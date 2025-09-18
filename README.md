# 🔒 ZK4500 Fingerprint Matcher (C# SDK + Node.js Wrapper)

This project provides a Node.js-compatible wrapper for the **ZK4500 Fingerprint SDK**, allowing fingerprint template matching (.dat format) using a native C# SDK wrapped with `edge-js`.

Ideal for biometric authentication use-cases and community testing, this repo enables developers to easily:

- 🖐 Initialize the ZK4500 fingerprint SDK
- 🧬 Match two fingerprint templates (`.dat`)
- 🧠 Optionally extract templates from fingerprint images
- 🧪 Extend and test ZK4500 biometric capabilities

---

## 📂 Project Structure

```

ZKFingerWrapper/
├── ZKWrapper.cs # Main C# SDK wrapper for edge-js
├── libzkfp.dll # Native SDK DLL (x86 or x64 based on device)
├── libzkfpcsharp.dll # .NET binding for SDK
├── ZKFingerWrapper.dll # Compiled DLL to be used by Node.js
├── template1.dat # Sample fingerprint template
├── template2.dat # Sample fingerprint template
├── test.js # Node.js test file using edge-js

```
---

## ⚙️ Requirements

### 🔧 Software

- Visual Studio 2019+ (or `dotnet` CLI)
- Node.js v14+ (tested with `edge-js`)
- [.NET Framework 4.7.2](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net472)

> ✅ Ensure your development environment is **Windows** with proper device drivers for ZK4500 installed.

---

## 🛠️ Setup Instructions

### 1️⃣ Build the C# DLL

1. Open or create a Class Library project in Visual Studio.
2. Add `ZKWrapper.cs` to the project.
3. Reference `libzkfpcsharp.dll` in your project.
4. Place both `libzkfpcsharp.dll` and `libzkfp.dll` in the **output folder** (e.g., `bin/Debug`).
5. Build the project to generate `ZKFingerWrapper.dll`.

### 2️⃣ Install Node.js Dependencies

```bash
npm install edge-js fs
```

## 📦 ZKWrapper.cs Overview


Key methods exposed to Node.js:

- Init() – Initialize the SDK

- Finalize() – Finalize/cleanup SDK

- Match(template1, template2) – Match two fingerprint templates

- ExtractFromImage(path, dpi) – Extract fingerprint template from an image (optional)

- ⚒️💡 Extend more bindings ( wrappers ) based on your need 💡⚒️



## Example Code

```
const edge = require('edge-js');
const fs = require("fs");

const assemblyFile = 'ZKFingerWrapper.dll';

const Init = edge.func({
    assemblyFile,
    typeName: 'ZKFingerWrapper.ZKWrapper',
    methodName: 'Init'
});

const Match = edge.func({
    assemblyFile,
    typeName: 'ZKFingerWrapper.ZKWrapper',
    methodName: 'Match'
});

Init(null, function (error, result) {
    if (error) throw error;
    console.log("Init Result:", result);

    const tem1 = fs.readFileSync('template1.dat');
    const tem2 = fs.readFileSync('template2.dat');

    Match({ template1: tem1, template2: tem2 }, function (error, result) {
        if (error) throw error;
        console.log("Match Result:", result > 0 ? "✅ Match!" : "❌ No Match");
    });
});


```


## 🧠 Notes 

- **This code has been tested against the ZK4500 fingerprint scanner only⚠️**.

- **Make sure the scanner is connected, and its driver is installed properly before initializing the SDK.⚠️**



---

## 🖼️ Flutter Windows Client for Fingerprint Testing

Looking for a GUI to test the ZK4500 fingerprint sensor on **Windows OS**?

Check out the **Flutter-based Windows desktop client** built specifically for this SDK:

🔗 **biometric_fingerprint_sensor**  
➡️ [https://github.com/thanwannahtun/biometric_fingerprint_sensor](https://github.com/thanwannahtun/biometric_fingerprint_sensor)

### 🔍 Features:
- Built using [Flutter](https://flutter.dev/) with **Windows desktop support**
- Communicates with the ZK4500 fingerprint scanner using `C` foreign language `( C SDK )`
- Captures and matches fingerprint templates
- Provides GUI for testing and demo purposes
- Uses `.dat, .bmp , .jpg , based64encoded string` fingerprint template format (compatible with this SDK)

> ⚠️ Currently supports **Windows OS only**

---