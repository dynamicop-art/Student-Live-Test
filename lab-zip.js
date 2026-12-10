// Deliberately narrow ZIP format: one self-contained UTF-8 index.html, stored or deflated.
export async function readLabZip(file){
 if(file.size>550000||file.size<22)throw Error('ZIP size must be 22–550,000 bytes');
 const a=new Uint8Array(await file.arrayBuffer()),v=new DataView(a.buffer),u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);
 let e=-1;for(let i=a.length-22;i>=Math.max(0,a.length-65557);i--)if(u32(i)===0x06054b50&&i+22+u16(i+20)===a.length){e=i;break;}
 if(e<0||u16(e+4)||u16(e+6)||u16(e+8)!==1||u16(e+10)!==1)throw Error('ZIP must contain exactly one index.html');
 const c=u32(e+16);if(c+46>e||u32(c)!==0x02014b50||c+u32(e+12)!==e)throw Error('Invalid directory');
 const flags=u16(c+8),method=u16(c+10),size=u32(c+24),packed=u32(c+20),nameLen=u16(c+28),off=u32(c+42);
 if(flags&1||![0,8].includes(method)||size>450000||size<1||c+46+nameLen+u16(c+30)+u16(c+32)!==e||new TextDecoder().decode(a.slice(c+46,c+46+nameLen))!=='index.html')throw Error('Only unencrypted root index.html (max 450 KB) allowed');
 if(off+30>c||u32(off)!==0x04034b50||u16(off+8)!==method||new TextDecoder().decode(a.slice(off+30,off+30+u16(off+26)))!=='index.html')throw Error('Invalid local entry');
 const start=off+30+u16(off+26)+u16(off+28);if(start+packed>c)throw Error('Truncated entry');
 let data=a.slice(start,start+packed);if(method===8){const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let chunks=[],n=0;try{while(true){const {done,value}=await reader.read();if(done)break;n+=value.length;if(n>450000)throw Error('Expanded file too large');chunks.push(value);}}finally{await reader.cancel();}data=new Uint8Array(n);let pos=0;for(const x of chunks){data.set(x,pos);pos+=x.length;}}
 if(data.length!==size)throw Error('Size mismatch');let crc=0xffffffff;for(const b of data){crc^=b;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}if((~crc>>>0)!==u32(c+16))throw Error('CRC mismatch');
 const html=new TextDecoder('utf-8',{fatal:true}).decode(data);if(!/<html[\s>]/i.test(html))throw Error('Complete HTML document required');return html;
}
export function showLab(frame,html){frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';const policy=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none'">`;frame.srcdoc='<!doctype html>'+policy+html.replace(/^\s*<!doctype[^>]*>/i,'');}
