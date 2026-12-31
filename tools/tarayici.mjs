// Araçların ortak tarayıcısı. Windows'ta yüklü Chrome ve ekran kartı; başka yerde CHROMIUM yolu ya da Playwright'ın kendi Chromium'u (yazılımla çizim).
import {chromium} from 'playwright-core';import {existsSync} from 'node:fs';
export const ac=()=>process.platform==='win32'?chromium.launch({channel:'chrome',headless:true,args:['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']}):chromium.launch({headless:true,...(process.env.CHROMIUM||existsSync('/opt/pw-browsers/chromium')?{executablePath:process.env.CHROMIUM||'/opt/pw-browsers/chromium'}:{}),args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
export const TEMA=process.env.TEMA?'&tema='+process.env.TEMA:'';
