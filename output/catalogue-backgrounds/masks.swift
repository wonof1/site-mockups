import Foundation
import Vision
import CoreImage

// Writes a soft foreground (person/garment) mask PNG for each input image: masks.swift <out-dir> <image>...
let context = CIContext()
let args = Array(CommandLine.arguments.dropFirst())
let outDir = URL(fileURLWithPath: args[0])
try FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)
for path in args.dropFirst() {
    let url = URL(fileURLWithPath: path)
    guard let source = CIImage(contentsOf: url) else { fatalError("Cannot load \(path)") }
    let handler = VNImageRequestHandler(ciImage: source, options: [:])
    let request = VNGenerateForegroundInstanceMaskRequest()
    try handler.perform([request])
    guard let observation = request.results?.first else { fatalError("No foreground in \(path)") }
    let buffer = try observation.generateScaledMaskForImage(forInstances: observation.allInstances, from: handler)
    let mask = CIImage(cvPixelBuffer: buffer)
    let name = url.deletingPathExtension().lastPathComponent + ".png"
    try context.writePNGRepresentation(of: mask, to: outDir.appendingPathComponent(name), format: .L8, colorSpace: CGColorSpaceCreateDeviceGray())
    print("mask \(name)")
}
