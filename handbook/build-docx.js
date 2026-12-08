// Builds the printable Keeper's Handbook (.docx) from handbook.json (same source as the in-game panel).
const fs=require('fs');const D=require('docx');
const {Document,Packer,Paragraph,TextRun,HeadingLevel,Table,TableRow,TableCell,WidthType,ShadingType,AlignmentType,LevelFormat,TableOfContents,PageBreak,Footer,PageNumber,BorderStyle}=D;
const hb=JSON.parse(fs.readFileSync(__dirname+'/handbook.json','utf8'));
const kids=[];
kids.push(new Paragraph({heading:HeadingLevel.TITLE,alignment:AlignmentType.CENTER,children:[new TextRun("Ant Farm Simulator")]}));
kids.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:200},children:[new TextRun({text:"Keeper's Handbook",size:36,bold:true,color:"1B5AA0"})]}));
kids.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:400},children:[new TextRun({text:"Game version "+hb.version+" · How to play, keep your queen alive, and care for every species",italics:true,size:22,color:"555555"})]}));
kids.push(new TableOfContents("Contents",{hyperlink:true,headingStyleRange:"1-2"}));
kids.push(new Paragraph({children:[new PageBreak()]}));
const W=9360,cw=[3200,1100,1300,3760];
const cell=(t,w,head)=>new TableCell({width:{size:w,type:WidthType.DXA},margins:{top:60,bottom:60,left:100,right:100},shading:head?{type:ShadingType.CLEAR,fill:"0F3A66",color:"auto"}:undefined,children:[new Paragraph({children:[new TextRun({text:t,bold:!!head,color:head?"FFFFFF":undefined,size:20})]})]});
for(const c of hb.chapters){
 kids.push(new Paragraph({heading:HeadingLevel.HEADING_1,children:[new TextRun(c.t)]}));
 for(const s of c.s||[]){kids.push(new Paragraph({heading:HeadingLevel.HEADING_2,children:[new TextRun(s.h)]}));
  for(const p of s.p){const b=/^[•✔] /.test(p);kids.push(b?new Paragraph({numbering:{reference:p[0]==='✔'?'check':'bul',level:0},children:[new TextRun(p.slice(2))]}):new Paragraph({spacing:{after:120},children:[new TextRun(p)]}))}}
 if(c.table)kids.push(new Table({width:{size:W,type:WidthType.DXA},columnWidths:cw,rows:[new TableRow({tableHeader:true,children:c.table.head.map((h,i)=>cell(h,cw[i],1))}),...c.table.rows.map(r=>new TableRow({children:r.map((t,i)=>cell(t,cw[i]))}))]}));
}
const doc=new Document({creator:"Ant Farm Simulator",title:hb.title,
 styles:{default:{document:{run:{font:"Calibri",size:22}}},paragraphStyles:[
  {id:"Title",name:"Title",basedOn:"Normal",run:{font:"Calibri",size:56,bold:true,color:"0C2C4A"},paragraph:{spacing:{before:2400,after:120},keepNext:true}},
  {id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:"Calibri",size:32,bold:true,color:"0C2C4A"},paragraph:{spacing:{before:360,after:120},keepNext:true,outlineLevel:0,border:{bottom:{style:BorderStyle.SINGLE,size:8,color:"2F9CFF",space:4}}}},
  {id:"Heading2",name:"Heading 2",basedOn:"Normal",next:"Normal",quickFormat:true,run:{font:"Calibri",size:25,bold:true,color:"1B5AA0"},paragraph:{spacing:{before:220,after:80},keepNext:true,outlineLevel:1}}]},
 numbering:{config:[{reference:'bul',levels:[{level:0,format:LevelFormat.BULLET,text:"•",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]},
  {reference:'check',levels:[{level:0,format:LevelFormat.BULLET,text:"✔",alignment:AlignmentType.LEFT,style:{paragraph:{indent:{left:540,hanging:270}}}}]}]},
 features:{updateFields:true},
 sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1440,bottom:1440,left:1440,right:1440}}},
  footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({text:"Ant Farm Simulator · Keeper's Handbook · Page ",size:18,color:"777777"}),new TextRun({children:[PageNumber.CURRENT],size:18,color:"777777"})]})]})},
  children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(process.argv[2],b);console.log('ok',b.length)});
