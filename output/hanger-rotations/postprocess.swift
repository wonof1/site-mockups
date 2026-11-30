import Foundation
import Vision
import CoreImage
import ImageIO
let manager = FileManager.default
let context = CIContext()
for folder in CommandLine.arguments.dropFirst() {
    let input = URL(fileURLWithPath: folder).appendingPathComponent("frames")
    let output = URL(fileURLWithPath: folder).appendingPathComponent("clean")
    try manager.createDirectory(at: output, withIntermediateDirectories: true)
    let files = try manager.contentsOfDirectory(at: input, includingPropertiesForKeys: nil).filter { $0.pathExtension == "png" }.sorted { $0.lastPathComponent < $1.lastPathComponent }
    for (index, file) in files.enumerated() {
        try autoreleasepool {
            guard let source = CIImage(contentsOf: file) else { fatalError("Cannot load frame") }
            let handler = VNImageRequestHandler(ciImage: source, options: [:])
            let request = VNGenerateForegroundInstanceMaskRequest()
            try handler.perform([request])
            guard let observation = request.results?.first, !observation.allInstances.isEmpty else { fatalError("No foreground in \(file.lastPathComponent)") }
            let maskBuffer = try observation.generateScaledMaskForImage(forInstances: observation.allInstances, from: handler)
            let mask = CIImage(cvPixelBuffer: maskBuffer)
            let background = CIImage(color: CIColor.white).cropped(to: source.extent)
            let composited = source.applyingFilter("CIBlendWithMask", parameters: [kCIInputBackgroundImageKey: background, kCIInputMaskImageKey: mask]).cropped(to: source.extent)
            try context.writePNGRepresentation(of: composited, to: output.appendingPathComponent(file.lastPathComponent), format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
        }
        if index % 24 == 0 { print("\(folder): \(index + 1)/\(files.count)"); fflush(stdout) }
    }
    print("Completed \(folder): \(files.count) frames")
}
