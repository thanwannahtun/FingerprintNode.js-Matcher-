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

    const tem1 = fs.readFileSync('thumb_1.dat');
    const tem2 = fs.readFileSync('thumb_1.dat');

    Match({ template1: tem1, template2: tem2 }, function (error, result) {
        if (error) throw error;
        console.log("Match Result:", result);
    });
});
