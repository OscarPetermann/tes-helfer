#!/usr/bin/env node
// Baut aus src/ die einzelne, eigenständige Datei docs/index.html.
// Aufruf:  node build.js
const fs=require('fs'),path=require('path');
const root=__dirname,S=p=>fs.readFileSync(path.join(root,'src',p),'utf8');
let html=S('index.src.html');
html=html.replace(/<script><!--@include ([^>]*?)--><\/script>/g,(_,l)=>'<script>'+l.trim().split(/\s+/).map(S).join('')+'</script>');
html=html.replace(/<!--@style ([^>]*?)-->/g,(_,f)=>S(f));
html=html.replace(/<style><!--@style/g,'<style><!--@style');
fs.mkdirSync(path.join(root,'docs'),{recursive:true});
fs.writeFileSync(path.join(root,'docs','index.html'),html);
console.log('docs/index.html',(html.length/1024).toFixed(0)+' KB');
