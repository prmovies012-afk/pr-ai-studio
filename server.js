/** PR AI Studio API scaffold. Provider secrets stay server-side. */
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({limit:'2mb'}));
app.use(express.static(__dirname));
app.get('/api/status',(_req,res)=>res.json({ok:true,app:'PR AI Studio',seedance:Boolean(process.env.SEEDANCE_API_KEY&&process.env.SEEDANCE_API_URL),freeModel:Boolean(process.env.FREE_VIDEO_API_URL),generationConnected:false}));
app.post('/api/generate',async(req,res)=>{
 const {model,prompt,duration,ratio,quality,mode}=req.body||{};
 if(typeof prompt!=='string'||!prompt.trim())return res.status(400).json({error:'A video prompt is required.'});
 if(!['seedance','free'].includes(model))return res.status(400).json({error:'Unsupported model.'});
 if(!['text','image'].includes(mode))return res.status(400).json({error:'Unsupported generation mode.'});
 if(![5,10,15].includes(Number(duration)))return res.status(400).json({error:'Duration must be 5, 10, or 15 seconds.'});
 if(!['9:16','16:9','1:1'].includes(ratio))return res.status(400).json({error:'Unsupported aspect ratio.'});
 if(!['480p','720p','1080p'].includes(quality))return res.status(400).json({error:'Unsupported quality.'});
 if(model==='seedance'){
  if(!process.env.SEEDANCE_API_KEY||!process.env.SEEDANCE_API_URL)return res.status(503).json({error:'Seedance is not configured. Add an authorized provider API URL and key on the server.'});
  return res.status(501).json({error:'Provider credentials found, but the provider-specific API adapter is not implemented. Official API documentation is required.'});
 }
 if(!process.env.FREE_VIDEO_API_URL)return res.status(503).json({error:'No open-source inference endpoint is configured. Set FREE_VIDEO_API_URL on the server.'});
 return res.status(501).json({error:'Inference endpoint found, but its workflow adapter is not implemented. Configure the exact model workflow first.'});
});
app.get('*',(_req,res)=>res.sendFile(path.join(__dirname,'index.html')));
const port=Number(process.env.PORT||3000);
app.listen(port,()=>console.log('PR AI Studio listening on port '+port));
