// Tarjeta del aviso de WhatsApp. La usan la app (index.html) y el envío automático (avisos/).
export const ANCHO=1080,ALTO=1350;
export const PAGO={titular:"Andres Renteria",llaves:[["Nequi","@3115787590"],["DaviPlata","@PLATA3115787590"]],
  nota:"Antes de enviar el dinero, valida los datos con tu proveedor."};
export const TEXTO_PAGO=`\n\nPagos por llave:\n${PAGO.llaves.map(([b,l])=>`${b}: ${l}`).join("\n")}\nTitular: ${PAGO.titular}\n\n⚠️ ${PAGO.nota}`;

// a = {nombre, titulo, dato, linea, pago}  ·  recibo: {exito:true, nombre, titulo, monto, concepto, dato}
export function dibujar(x,a,logo,fondo){
  const W=ANCHO,H=ALTO;
  const caja=(px,py,w,h,r,relleno,borde,g=3)=>{x.beginPath();x.roundRect(px,py,w,h,r);if(relleno){x.fillStyle=relleno;x.fill()}if(borde){x.strokeStyle=borde;x.lineWidth=g;x.stroke()}};
  const linea=(t,cx,y,tam,peso,color,max=960)=>{let k=tam;do{x.font=`${peso} ${k}px 'Exo 2', Arial, sans-serif`;k-=1}while(x.measureText(t).width>max&&k>20);x.fillStyle=color;x.fillText(t,cx,y)};
  x.textAlign="center";x.textBaseline="alphabetic";
  x.fillStyle="#061230";x.fillRect(0,0,W,H);
  if(fondo) x.drawImage(fondo,0,-52,W,W*fondo.height/fondo.width);
  // arriba se oscurece para el logo y abajo para que se lea el texto
  let g=x.createLinearGradient(0,0,0,320);g.addColorStop(0,"rgba(4,13,38,0.72)");g.addColorStop(1,"rgba(4,13,38,0)");x.fillStyle=g;x.fillRect(0,0,W,320);
  g=x.createLinearGradient(0,672,0,H);g.addColorStop(0,"rgba(6,18,48,0)");g.addColorStop(.12,"rgba(6,20,54,0.88)");g.addColorStop(.24,"#07183f");g.addColorStop(1,"#0d3a78");x.fillStyle=g;x.fillRect(0,672,W,H-672);
  if(logo){const w=342;x.drawImage(logo,(W-w)/2,8,w,w*logo.height/logo.width)}
  if(a.exito){
    // recibo de pago
    let r=x.createRadialGradient(540,800,10,540,800,330);r.addColorStop(0,"rgba(40,220,130,0.42)");r.addColorStop(1,"rgba(40,220,130,0)");x.fillStyle=r;x.fillRect(0,470,W,660);
    x.beginPath();x.arc(540,796,66,0,7);r=x.createLinearGradient(0,730,0,862);r.addColorStop(0,"#35d98c");r.addColorStop(1,"#0c8a52");x.fillStyle=r;x.fill();x.strokeStyle="#ffffff";x.lineWidth=6;x.stroke();
    x.beginPath();x.moveTo(510,798);x.lineTo(532,820);x.lineTo(573,774);x.lineWidth=13;x.lineCap="round";x.lineJoin="round";x.stroke();
    linea(a.titulo,540,942,76,700,"#ffffff");
    linea(`Gracias, ${a.nombre}`,540,996,40,600,"#dce9ff");
    caja(230,1022,620,106,24,"rgba(3,11,32,0.7)","#3ddc92",4);linea(a.monto,540,1097,68,700,"#7df5b8",580);
    if(a.concepto) linea(a.concepto,540,1172,36,600,"#ffffff");
    caja(70,1196,W-140,72,18,"rgba(255,255,255,0.97)");linea(a.dato,540,1244,36,700,"#0b2c66",880);
    linea("Gracias por confiar en JR ING",540,1318,30,500,"#b9d3fa");
    return;
  }
  const d=a.pago?0:46;
  linea(`Hola, ${a.nombre}`,540,790+d,44,600,"#dce9ff");
  linea(a.titulo,540,856+d,56,700,"#ffffff");
  if(a.dato){caja(170,882+d,740,100,24,"rgba(3,11,32,0.7)","#e2b94f",4);linea(a.dato,540,950+d,54,700,"#ffd976",700)}
  if(a.linea) linea(a.linea,540,(a.pago?1026:1070)+d,38,600,"#ffffff");
  if(a.pago){
    const y=1050,n=PAGO.llaves.length,sep=20,w=(W-100-sep*(n-1))/n;
    PAGO.llaves.forEach(([banco,llave],i)=>{
      const px=50+i*(w+sep),c=px+w/2;
      caja(px,y,w,142,22,"rgba(255,255,255,0.97)");
      linea(`Llave ${banco}`,c,y+40,28,600,"#33507f",w-40);
      linea(llave,c,y+87,46,700,"#0b2c66",w-36);
      linea(PAGO.titular,c,y+122,26,600,"#33507f",w-40);
    });
    caja(50,1212,W-100,58,16,"rgba(255,200,80,0.16)","rgba(255,205,100,0.75)",2);
    linea(PAGO.nota,540,1251,29,600,"#ffe3a0",920);
  }
  linea("Gracias por confiar en JR ING",540,1318,30,500,"#b9d3fa");
}
