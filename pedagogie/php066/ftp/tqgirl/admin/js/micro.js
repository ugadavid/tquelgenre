// Ne transmet au navigateur que le canal mono de la prise, en blocs PCM.
class MicroDavid extends AudioWorkletProcessor {
 constructor(){
  super()
  this.buf=new Float32Array(4096)
  this.pos=0
  this.done=false
  this.port.onmessage=()=>{this.done=true;this.port.postMessage(this.buf.slice(0,this.pos));this.port.postMessage(null)}
 }
 process(inputs){
  if(this.done)return false
  const samples=inputs[0]?.[0]
  if(samples)for(const x of samples){
   this.buf[this.pos++]=x
   if(this.pos===this.buf.length){this.port.postMessage(this.buf);this.pos=0}
  }
  return true
 }
}
registerProcessor('micro-david',MicroDavid)

