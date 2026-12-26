// Places everyone on the big map: older generations at the top, relatives and enemies near each other.
import {createRequire} from 'module';import fs from 'fs';
const d3=await import(process.env.D3||'d3-force');
const {G,links,deg}=JSON.parse(fs.readFileSync('/tmp/lay.json'));
const H=96,W=1000;let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
const nodes=Object.keys(G).map(id=>({id,g:G[id],x:(rnd()-.5)*W,y:G[id]*H,r:9+Math.min(15,Math.sqrt(deg[id])*2.3)}));
const L=links.map(([source,target,w])=>({source,target,w}));
const sim=d3.forceSimulation(nodes).randomSource(rnd)
 .force('l',d3.forceLink(L).id(d=>d.id).distance(l=>l.w==3?60:l.w==2?46:90).strength(l=>l.w==3?.5:l.w==2?.35:.05))
 .force('c',d3.forceManyBody().strength(-190).distanceMax(420)).force('x',d3.forceX(0).strength(.035))
 .force('y',d3.forceY(d=>d.g*H).strength(.55)).force('o',d3.forceCollide(d=>d.r+17).strength(.9).iterations(3)).stop();
for(let i=0;i<900;i++)sim.tick();
console.log(JSON.stringify(Object.fromEntries(nodes.map(n=>[n.id,[Math.round(n.x),Math.round(n.y)]]))));
