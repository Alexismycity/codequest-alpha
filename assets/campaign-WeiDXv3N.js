function ce(e){let a=2166136261;for(const t of String(e))a=Math.imul(a^t.charCodeAt(0),16777619);return a>>>0}class de{constructor(a){this.state=a>>>0}next(){let a=this.state+=1831565813;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}int(a,t){return a+Math.floor(this.next()*(t-a+1))}pick(a){return a[this.int(0,a.length-1)]}shuffle(a){const t=[...a];for(let n=t.length-1;n>0;n--){const i=this.int(0,n);[t[n],t[i]]=[t[i],t[n]]}return t}numbers(a,t,n){return Array.from({length:a},()=>this.int(t,n))}}const ue=[[1,0],[0,1],[-1,0],[0,-1]],O=([e,a])=>({x:e,y:a}),X=(e,a)=>e+","+a;function ve(e,a,t){return Number.isInteger(a)&&Number.isInteger(t)&&t>=0&&t<e.length&&a>=0&&a<e[t].length&&!"#~".includes(e[t][a])}function P(e,a,t,n=new Set){const i=[a],r=new Map([[X(...a),null]]);for(let s=0;s<i.length;s++){const o=i[s];if(o[0]===t[0]&&o[1]===t[1]){const h=[];for(let l=o;l;l=r.get(X(...l)))h.push(l);return h.reverse()}for(const[h,l]of ue){const c=o[0]+h,d=o[1]+l,u=X(c,d);ve(e,c,d)&&!r.has(u)&&!n.has(u)&&(r.set(u,o),i.push([c,d]))}}return[]}function be(e,a=0){const t=9+2*((a+e.int(0,1))%3),n=7+2*((a+e.int(0,1))%2),i=Array.from({length:n},()=>Array(t).fill("#")),r=[1,1],s=[r];for(i[1][1]=".";s.length;){const[d,u]=s[s.length-1],p=e.shuffle(ue).find(([D,j])=>{const k=d+D*2,A=u+j*2;return k>0&&A>0&&k<t-1&&A<n-1&&i[A][k]==="#"});if(!p){s.pop();continue}const[g,x]=p;i[u+x][d+g]=".",i[u+2*x][d+2*g]=".",s.push([d+2*g,u+2*x])}const o=[];for(let d=1;d<n-1;d++)for(let u=1;u<t-1;u++)i[d][u]==="#"&&(i[d-1][u]==="."&&i[d+1][u]==="."||i[d][u-1]==="."&&i[d][u+1]===".")&&o.push([u,d]);for(const[d,u]of e.shuffle(o).slice(0,e.int(1,3)))i[u][d]=".";const h=[t-2,n-2];i[h[1]][h[0]]="E";const l=i.map(d=>d.join("")),c=[];for(let d=1;d<n-1;d++)for(let u=1;u<t-1;u++)i[d][u]==="."&&(u!==r[0]||d!==r[1])&&c.push([u,d]);return{map:l,start:r,exit:h,cells:e.shuffle(c)}}function xe(e){let a,t;const n=[],i={"*":"shard",k:"key",g:"enemy",a:"ally",b:"beacon",c:"coin"};return{map:e.map((s,o)=>[...s].map((h,l)=>{if(h==="@")return a=[l,o],".";if(h==="E"&&(t=[l,o]),i[h]){const c=i[h],d=n.filter(u=>u.type===c).length+1;return n.push({id:c+"-"+d,type:c,x:l,y:o}),"."}return h}).join("")),start:a,exit:t,entities:n,data:{exit:O(t)}}}function C(e,a){const{map:t,start:n,exit:i,cells:r}=be(e,a);return{map:t,start:n,exit:i,cells:r,entities:[],data:{exit:O(i)}}}function E(e){return O(e)}function S(e,a,t,n,i={}){const r={id:n,type:a,...O(t),...i};return e.entities.push(r),r}function m(e,a,t=4,n=9){return t+(a+e.int(0,n-t))%(n-t+1)}function B(e,a){const t=m(e,a,6,12),n=Array.from({length:t},()=>[]);function i(r,s){r!==s&&!n[r].includes(s)&&(n[r].push(s),n[s].push(r))}for(let r=1;r<t;r++)i(r,e.int(0,r-1));for(let r=0;r<t>>1;r++)i(e.int(0,t-1),e.int(0,t-1));return n.map(r=>r.sort((s,o)=>s-o))}function V(e,a){const t=11+2*(a%2),n=7+2*(a%2),i=Array.from({length:n},(l,c)=>Array.from({length:t},(d,u)=>!u||!c||u===t-1||c===n-1?"#":".")),r=[];for(let l=2;l<n-2;l+=2)for(let c=3;c<t-2;c+=3)r.push([c,l]);for(const[l,c]of e.shuffle(r).slice(0,e.int(1,r.length)))i[c][l]="~";const s=[1,Math.floor(n/2)],o=[t-2,Math.floor(n/2)];i[o[1]][o[0]]="E";const h=[];for(let l=1;l<n-1;l++)for(let c=1;c<t-1;c++)i[l][c]==="."&&(c!==s[0]||l!==s[1])&&h.push([c,l]);return{map:i.map(l=>l.join("")),start:s,exit:o,cells:e.shuffle(h),entities:[],data:{exit:O(o)}}}const ke=[{title:"High-water count",instruction:"Count readings greater than or equal to the threshold.",strategy:"Start a count at zero and add one whenever a reading meets the threshold.",oracle:(e,a)=>e.filter(t=>t>=a).length,python:`value = 0
for reading in readings:
    if reading >= limit: value += 1`,javascript:`let value = 0;
for (const reading of readings) if (reading >= limit) value++;`},{title:"Storm balance",instruction:"Sum each reading’s signed difference from the threshold.",strategy:"Add reading minus threshold for every reading. Small readings make a negative contribution.",oracle:(e,a)=>e.reduce((t,n)=>t+n,0)-e.length*a,python:`value = 0
for reading in readings:
    value += reading - limit`,javascript:`let value = 0;
for (const reading of readings) value += reading - limit;`},{title:"First alarm",instruction:"Find the first zero-based index with a reading above the threshold, or −1 if none qualifies.",strategy:"Scan the sequence in order and stop when the first reading is strictly above the threshold.",oracle:(e,a)=>e.findIndex(t=>t>a),python:`value = -1
for i in range(len(readings)):
    if readings[i] > limit:
        value = i
        break`,javascript:`let value = -1;
for (let i=0; i<readings.length; i++) {
  if (readings[i] > limit) { value=i; break; }
}`},{title:"Last quiet watch",instruction:"Find the last zero-based index with a reading below the threshold, or −1 if none qualifies.",strategy:"Overwrite the saved index on each quiet reading, so the last one survives.",oracle:(e,a)=>e.reduce((t,n,i)=>n<a?i:t,-1),python:`value = -1
for i in range(len(readings)):
    if readings[i] < limit: value = i`,javascript:`let value = -1;
for (let i=0; i<readings.length; i++) if (readings[i] < limit) value=i;`},{title:"Warning streak",instruction:"Find the longest consecutive run of readings at or above the threshold.",strategy:"Maintain a current run and the best run. Reset the current run on a low reading.",oracle:(e,a)=>Math.max(0,...e.map(t=>t>=a?"1":"0").join("").split("0").map(t=>t.length)),python:`value = 0
streak = 0
for reading in readings:
    if reading >= limit: streak += 1
    else: streak = 0
    value = max(value, streak)`,javascript:`let value = 0, streak = 0;
for (const reading of readings) {
  streak = reading >= limit ? streak+1 : 0;
  value = Math.max(value, streak);
}`},{title:"Repair ration",instruction:"Sum only the excess above the threshold across all readings.",strategy:"A reading at or below the threshold contributes zero. Add the difference for higher readings.",oracle:(e,a)=>e.filter(t=>t>a).reduce((t,n)=>t+n-a,0),python:`value = 0
for reading in readings:
    if reading > limit: value += reading - limit`,javascript:`let value = 0;
for (const reading of readings) if (reading > limit) value += reading-limit;`},{title:"Rising front",instruction:"Count the length of the strictly increasing prefix, including the first reading.",strategy:"Start with the first reading. Stop at the first value that does not exceed its predecessor.",oracle:e=>{const a=e.findIndex((t,n)=>n>0&&t<=e[n-1]);return a<0?e.length:a},python:`value = 1
while value < len(readings) and readings[value] > readings[value-1]:
    value += 1`,javascript:`let value = 1;
while (value < readings.length && readings[value] > readings[value-1]) value++;`},{title:"Falling edges",instruction:"Count neighboring pairs in which the later reading is strictly lower.",strategy:"Start comparing at index one so the preceding reading exists.",oracle:e=>e.slice(1).filter((a,t)=>a<e[t]).length,python:`value = 0
for i in range(1, len(readings)):
    if readings[i] < readings[i-1]: value += 1`,javascript:`let value = 0;
for (let i=1; i<readings.length; i++) if (readings[i] < readings[i-1]) value++;`},{title:"Relay seal",instruction:"Compute the weighted sum of readings, multiplying the first by 1, the second by 2 and so on.",strategy:"Use the position plus one as each multiplier while accumulating the total.",oracle:e=>e.reduce((a,t,n)=>a+t*(n+1),0),python:`value = 0
for i in range(len(readings)):
    value += (i+1) * readings[i]`,javascript:`let value = 0;
for (let i=0; i<readings.length; i++) value += (i+1)*readings[i];`},{title:"Distinct echoes",instruction:"Count how many different reading values appear.",strategy:"Remember values already encountered and count each distinct reading only once.",oracle:e=>new Set(e).size,python:`seen = []
for reading in readings:
    if reading not in seen: seen.append(reading)
value = len(seen)`,javascript:`const seen = [];
for (const reading of readings) if (!seen.includes(reading)) seen.push(reading);
const value = seen.length;`},{title:"Nearest mark",instruction:"Find the index of the reading closest to the threshold, breaking ties at the earliest index.",strategy:"Compare absolute differences. Update only when the new difference is strictly smaller.",oracle:(e,a)=>{const t=e.map(n=>Math.abs(n-a));return t.indexOf(Math.min(...t))},python:`value = 0
for i in range(1, len(readings)):
    if abs(readings[i]-limit) < abs(readings[value]-limit): value = i`,javascript:`let value = 0;
for (let i=1; i<readings.length; i++) if (Math.abs(readings[i]-limit) < Math.abs(readings[value]-limit)) value=i;`},{title:"Peak shutters",instruction:"Count strict interior peaks, readings larger than both immediate neighbors.",strategy:"Compare only internal positions to their left and right neighbors. Ties are not peaks.",oracle:e=>e.filter((a,t)=>t>0&&t<e.length-1&&e[t-1]<a&&e[t+1]<a).length,python:`value = 0
for i in range(1, len(readings)-1):
    if readings[i-1] < readings[i] and readings[i] > readings[i+1]: value += 1`,javascript:`let value = 0;
for (let i=1; i+1<readings.length; i++) if (readings[i-1]<readings[i] && readings[i]>readings[i+1]) value++;`},{title:"Crossing bells",instruction:"Count neighboring pairs that cross between below-threshold and at-or-above-threshold.",strategy:"Compare the Boolean threshold classification of each pair of adjacent readings.",oracle:(e,a)=>e.slice(1).filter((t,n)=>t>=a!=e[n]>=a).length,python:`value = 0
for i in range(1, len(readings)):
    if (readings[i] >= limit) != (readings[i-1] >= limit): value += 1`,javascript:`let value = 0;
for (let i=1; i<readings.length; i++) if ((readings[i]>=limit) !== (readings[i-1]>=limit)) value++;`},{title:"Alternating watch",instruction:"Add readings at even zero-based indices and subtract readings at odd indices.",strategy:"Start with a positive sign and reverse it after every reading.",oracle:e=>e.reduce((a,t,n)=>a+(n%2?-t:t),0),python:`value = 0
sign = 1
for reading in readings:
    value += sign * reading
    sign = -sign`,javascript:`let value = 0, sign = 1;
for (const reading of readings) { value += sign*reading; sign = -sign; }`}],te=e=>e.split(`
`).map(a=>"    "+a).join(`
`);function Te(e){if(!e.variant)return e;const a=ke[e.variant-1];if(!a)throw new Error("Unknown field order "+e.variant);const t=new de(ce(e.seed+"/dispatch")),n=t.numbers(t.int(5,12),0,12),i=t.int(3,9),r={readings:n,threshold:i},s={dispatch:a.oracle(n,i)},o="Before the main mission, read dispatch.readings and dispatch.threshold in hero.getData(). "+a.instruction+' Send it with hero.say({"dispatch": value}).',h=`def transmit_dispatch():
`+te(`field = hero.getData()["dispatch"]
readings = field["readings"]
limit = field["threshold"]
`+a.python+`
hero.say({"dispatch": value})`)+`
transmit_dispatch()

`,l=`function transmitDispatch() {
`+te(`const field = hero.getData().dispatch;
const readings = field.readings, limit = field.threshold;
`+a.javascript+`
hero.say({dispatch:value});`)+`
}
transmitDispatch();

`,c=[...new Set([...e.allowedMethods,"say","getData"])];return{...e,title:e.chapter+" · "+a.title,fieldOrder:a.title,brief:e.brief+" "+o,learningObjective:e.learningObjective+" "+a.instruction,data:{...e.data,dispatch:r},goals:[{type:"say",value:s,label:"Transmit the "+a.title.toLowerCase()+" dispatch."},...e.goals],objectives:["Dispatch: "+a.instruction,...e.objectives],hints:e.hints.map((d,u)=>d+(u===1||u===5?" For the field dispatch, "+a.strategy[0].toLowerCase()+a.strategy.slice(1):u===2?' Read dispatch from hero.getData() and send an object with one key, "dispatch".':"")),starter:{python:"# Field dispatch: "+a.instruction+`
# Send {"dispatch": value} with hero.say().
`+e.starter.python,javascript:"// Field dispatch: "+a.instruction+`
// Send {dispatch: value} with hero.say().
`+e.starter.javascript},solutions:{python:h+e.solutions.python,javascript:l+e.solutions.javascript},budget:e.budget+1,allowedMethods:c,allowedAPI:c}}const Q=[{id:"catacombs",name:"The Forgotten Catacombs",short:"Catacombs",subtitle:"The lamplighter’s route",description:"Relight the buried road with sequences, coordinates, variables and your first combat commands.",color:"#e7b96a"},{id:"frontier",name:"The Verdant Frontier",short:"Frontier",subtitle:"Letters from the fen",description:"Keep a moving expedition supplied with loops, conditions, Boolean logic and resource counters.",color:"#96bc86"},{id:"desert",name:"The Iron Desert",short:"Desert",subtitle:"The caravan ledger",description:"Use functions, ordered lists and iteration to guide caravans across the salt works.",color:"#df996b"},{id:"citadel",name:"The Frostbound Citadel",short:"Citadel",subtitle:"The icebound archive",description:"Coordinate crews and decode the citadel through nested loops, records and dictionaries.",color:"#85c9de"},{id:"celestial",name:"The Celestial Kingdom",short:"Kingdom",subtitle:"The observatory letters",description:"Restore the observatories with sorting, searching, recursion, pathfinding and state machines.",color:"#c0a6ed"},{id:"dominion",name:"The Algorithmic Dominion",short:"Dominion",subtitle:"The broken relay",description:"Rebuild a relay network with graph traversal, dynamic programming and optimization.",color:"#efb17a"},{id:"tidelight",name:"The Tidelight Isles",short:"Tidelight",subtitle:"The pilot’s charts",description:"An optional harbor expedition, from salvaging signal glass to computing the safest crossing. Opens after Seedcatchers in the Verdant Frontier.",color:"#77bbbd",optional:!0,branchAfter:"frontier-seedcatchers"}].map((e,a)=>({...e,index:a,number:a+1,title:e.name})),z=["moveRight","moveLeft","moveUp","moveDown"],T=["getData","moveXY"],De=["getData","say","moveXY"],G=["attack","findNearestEnemy"],b={type:"exit"},M=(e="shard",a=1)=>({type:"collect",target:e,count:a}),K=e=>({type:"defeat",target:"enemy",count:e}),Z=(e="beacon",a=1)=>({type:"activate",target:e,count:a}),R=e=>({type:"say",value:e}),je=`arch = hero.getData()["exit"]
hero.moveXY(arch["x"], arch["y"])`,Ae=`const arch = hero.getData().exit;
hero.moveXY(arch.x, arch.y);`;function f(e,a,t=!0){return{python:e.trim()+(t?`
`+je:""),javascript:a.trim()+(t?`
`+Ae:"")}}function w(e,a){return{python:e.trim()+`
`,javascript:a.trim()+`
`}}function y(e,a,t,n,i,r){return[e,a,t,n,i,r]}function v(e){const{task:a,fields:t,makeData:n,python:i,javascript:r,strategy:s,outline:o,partial:h,explanation:l,focus:c,dispatch:d=!1}=e,u="Transmit the answer with hero.say(), then reach the exit.",p=d?" Visit the matching zero-based seal in data.posts before leaving.":"";let g="hero.say(answer)",x="hero.say(answer);";return d&&(g+=`
post = data["posts"][answer]
hero.moveXY(post["x"], post["y"])`,x+=`
const post = data.posts[answer];
hero.moveXY(post.x, post.y);`),{...e,allowedMethods:De,adaptive:!0,variants:e.variants??14,brief:e.brief+" "+t+p,learningObjective:c,objectives:[a,...d?["Visit the seal with the selected index in data.posts."]:[],"Reach the lit exit after transmitting the result."],hints:y(c,s,"hero.getData() returns this expedition’s record. "+u+p,o,h,l),starter:w("# "+t+`
data = hero.getData()
# `+a+`
# Transmit your answer and travel to data["exit"].`,"// "+t+`
const data = hero.getData();
// `+a+`
// Transmit your answer and travel to data.exit.`),solutions:f(`data = hero.getData()
`+i.trim()+`
`+g,`const data = hero.getData();
`+r.trim()+`
`+x),world(D,j){const k=C(D,j),{data:A,answer:W,postCount:we}=n(D,j);return Object.assign(k.data,A),k.goals=[R(W),b],d&&(k.data.posts=k.cells.slice(0,we).map(E),k.data.posts.forEach((ee,ye)=>S(k,"beacon",[ee.x,ee.y],"seal-"+ye)),k.goals.splice(1,0,Z("seal-"+W))),k.budget=d?160:85,k.answer=W,k}}}function q(e,a,t){return{...xe(e),goals:a,budget:t}}const Re=[{id:"first-light",title:"First Light",concept:"Sequential commands",archetype:"navigation",adaptive:!1,variants:0,brief:"A shard still glows on the old lamplighter’s road. Cross the gallery, recover its light, and carry it to the arch.",firstRunTip:"Choose Run code to try the starter. Add commands in the Script editor to collect the shard and reach the arch, then choose Submit.",objectives:["Collect the blue waystone shard.","Reach the lit arch three tiles east of your starting position."],learningObjective:"Write a sequence of actions in the order you want them to happen.",allowedMethods:["moveRight"],starter:w(`# Take your first step toward the shard.
hero.moveRight()`,`// Take your first step toward the shard.
hero.moveRight();`),solutions:f(`hero.moveRight()
hero.moveRight()
hero.moveRight()`,`hero.moveRight();
hero.moveRight();
hero.moveRight();`,!1),hints:y("Read the map from the hero to the lit arch. Each patch of floor is one tile.","The shard is already on your route. Walking over it picks it up.","hero.moveRight() moves one tile east. Parentheses tell the hero to act.","Count the tiles to the arch, then write one action for each tile.","Your starter already takes the first step. Put the same command on the next line.","Three rightward steps collect the shard on step two and reach the arch on step three. The program runs its lines from top to bottom."),world(){return q(["#########","##..#..##","#.......#","#.@.*E..#","##..#..##","###...###","#########"],[M(),b],9)}},{id:"crooked-stair",title:"The Crooked Stair",concept:"Changing direction",archetype:"navigation",adaptive:!1,variants:0,brief:"A fallen column split the cloister. Follow the only dry stair to the shrine on the far side.",objectives:["Recover the stairwell shard.","Trace the bent corridor to the exit."],learningObjective:"Sequence actions along two coordinate axes.",allowedMethods:z,starter:w(`# The first passage goes north.
hero.moveUp()`,`// The first passage goes north.
hero.moveUp();`),solutions:f(`hero.moveUp()
hero.moveUp()
hero.moveRight()
hero.moveRight()
hero.moveRight()
hero.moveDown()
hero.moveDown()`,`hero.moveUp();
hero.moveUp();
hero.moveRight();
hero.moveRight();
hero.moveRight();
hero.moveDown();
hero.moveDown();`,!1),hints:y("The wall divides the start from the exit. Look for the bend above it.","Trace the route with your finger before typing.","moveUp(), moveRight() and moveDown() act on hero.","Walk up to the top corridor, cross the gap, and come back down.","Two hero.moveUp() calls take you into the dry passage.","The dry route has two northward steps, three eastward steps and two southward steps. Moving into a wall consumes a tick."),world(){return q(["########","##..*..#","##.##.##","##@##E##","########"],[M(),b],12)}},{id:"brass-key",title:"The Brass Key",concept:"State and side effects",archetype:"puzzle",adaptive:!1,variants:0,brief:"The key keeper hung a brass key in the alcove below the barred door. Carrying it changes where you can walk.",objectives:["Pick up the brass key in the lower alcove.","Cross the locked door and reach the arch."],learningObjective:"Use the result of an earlier action to make a later action possible.",allowedMethods:z,starter:w(`# Take the key before approaching the door.
hero.moveDown()`,`// Take the key before approaching the door.
hero.moveDown();`),solutions:f(`hero.moveDown()
hero.moveUp()
hero.moveRight()
hero.moveRight()
hero.moveRight()
hero.moveRight()`,`hero.moveDown();
hero.moveUp();
hero.moveRight();
hero.moveRight();
hero.moveRight();
hero.moveRight();`,!1),hints:y("A locked door needs the key before the hero can pass.","Return to the fork after touching the key.","Try hero.moveDown(), hero.moveUp() and hero.moveRight().","Visit the alcove, return north, walk east to the exit.","The first two commands should take you down and back up.","Picking up the key updates inventory. Four steps east from the fork cross the door and reach the arch."),world(){return q(["#########","###..####","##@.D.E##","##k######","#########"],[M("key"),b],12)}},{id:"borrowed-flame",title:"A Borrowed Flame",concept:"Variables and properties",archetype:"collection",adaptive:!0,variants:0,brief:"Water carries the last shard to a different shelf each time. Ask your hero where it came to rest, then travel to the exit in hero.getData().",objectives:["Recover the drifting shard using its coordinates.","Carry the shard to the exit."],learningObjective:"Store an item in a variable and read its x and y properties.",allowedMethods:[...T,"findNearestItem"],starter:w(`shard = hero.findNearestItem()
# Move to shard.x and shard.y.`,`const shard = hero.findNearestItem();
// Move to shard.x and shard.y.`),solutions:f(`shard = hero.findNearestItem()
hero.moveXY(shard.x, shard.y)`,`const shard = hero.findNearestItem();
hero.moveXY(shard.x, shard.y);`),hints:y("A variable keeps track of the item that a query found.","First locate the shard, then read its two coordinates.","hero.findNearestItem() returns an item with x and y. hero.moveXY(x, y) travels to those coordinates.","Find the item, travel to it, read the exit record, then travel there.","After finding shard, try hero.moveXY(shard.x, shard.y).","The shard variable holds the current position on every test map. The exit is the coordinate record named exit inside hero.getData()."),world(e,a){const t=C(e,a);return S(t,"shard",t.cells[0],"last-flame"),{...t,goals:[M(),b],budget:100}}},{id:"bell-keeper",title:"The Bell Keeper",concept:"Targets and combat",archetype:"combat",adaptive:!1,variants:0,brief:"A hollow sentinel blocks the bell rope. Hold its target record, strike twice, and cross the gallery.",objectives:["Defeat the hollow sentinel.","Reach the bell arch."],learningObjective:"Pass an enemy record as an argument to an action.",allowedMethods:[...T,...G],starter:w(`sentinel = hero.findNearestEnemy()
# Pass the sentinel to hero.attack().`,`const sentinel = hero.findNearestEnemy();
// Pass the sentinel to hero.attack().`),solutions:f(`sentinel = hero.findNearestEnemy()
hero.attack(sentinel)
hero.attack(sentinel)`,`const sentinel = hero.findNearestEnemy();
hero.attack(sentinel);
hero.attack(sentinel);`),hints:y("Your attack needs a target.","Remember the sentinel once and pass the same record to both strikes.","hero.findNearestEnemy() returns a target for hero.attack(target).","Find a sentinel, strike it twice, then walk to the exit.","Try hero.attack(sentinel) after storing the result of the search.","The hero approaches and strikes the target. Its five health points require two ordinary warrior attacks. Read the exit coordinates from the expedition data."),world(){const e=q(["#########","###...###","#@.g..E.#","###...###","#########"],[K(1),b],25);return e.entities[0].health=5,e}},{id:"counterweight",title:"The Counterweight",concept:"Coordinates and switches",archetype:"puzzle",adaptive:!1,variants:0,brief:"The low gallery houses a pressure plate at (2, 4). Open the gate before taking the shard to the eastern arch. Select the shard on the map to see its coordinates in Inspect.",dataGuide:{description:"The exit coordinates are in the mission record. The shard is a map object. Select it on the map to read its coordinates in Inspect."},objectives:["Step onto the pressure plate at (2, 4).","Collect the gate shard.","Reach the eastern arch."],learningObjective:"Use ordered coordinate pairs to act on the environment.",allowedMethods:[...T],starter:w(`# x grows to the right and y grows downward.
hero.moveXY(2, 4)`,`// x grows to the right and y grows downward.
hero.moveXY(2, 4);`),solutions:f(`hero.moveXY(2, 4)
hero.moveXY(5, 2)`,`hero.moveXY(2, 4);
hero.moveXY(5, 2);`),hints:y("Use the plate to change the gate’s state.","The leading number in a coordinate is its column, starting from zero.","hero.moveXY(2, 4) walks to column 2, row 4.","Visit the plate, visit the shard, then reach the arch.","The shard sits just beyond the door, at column five on row two.","Travel to (2, 4), then (5, 2), then the exit from hero.getData(). Walking onto the switch opens the barrier."),world(){const e=q(["#########","##..#####","##@.D*.E#","##.######","##S######","#########"],[{type:"activate",target:"switch"},M(),b],25);return e.switches={"2,4":[[4,2]]},e}},{id:"echo-courier",title:"The Echo Courier",concept:"Strings and message passing",archetype:"puzzle",adaptive:!0,variants:0,brief:'The names of the old keepers rotate every watch. Read the current keeper in hero.getData()["keeper"], speak it, and carry the message to the exit.',objectives:["Say the current keeper’s exact name.","Reach the courier arch."],learningObjective:"Read a named string field and pass its value to a method.",allowedMethods:[...T,"say"],starter:w(`record = hero.getData()
# Read the keeper field.`,`const record = hero.getData();
// Read the keeper field.`),solutions:f(`record = hero.getData()
hero.say(record["keeper"])`,`const record = hero.getData();
hero.say(record.keeper);`),hints:y("Text can be stored in a record alongside numbers.","Each watch has its own keeper. Read the current name.","Use hero.getData() for the ledger and hero.say(message) to speak.","Read the record, look up keeper, speak the value, then walk to the exit.",'In Python, record["keeper"] reads the name. In JavaScript, record.keeper does the same.',"Passing the field’s value speaks the keeper’s name every watch. Quoting the word keeper would speak the field name itself."),world(e,a){const t=C(e,a);return t.data.keeper=e.pick(["Orin","Iona","Petra","Sela","Lyra","Venn","Ava"]),{...t,goals:[R(t.data.keeper),b],answer:t.data.keeper,budget:70}}},v({id:"candle-ledger",title:"The Candle Ledger",concept:"Arithmetic expressions",archetype:"resource",variants:0,brief:"The last vault owes wax to three galleries. Balance its inventory so the lamplighter can leave.",fields:"The ledger holds crates, perCrate and loose, three whole numbers.",focus:"Combine multiplication and addition in one expression.",task:"Transmit the total number of candles.",strategy:"Multiply the full crates by the candles in each, then add the loose candles.",outline:"Read three counts, multiply two of them, add the third, transmit and leave.",partial:'The full crates contribute data["crates"] * data["perCrate"] candles.',explanation:"Each identical crate contributes perCrate candles. Multiplication counts the packed candles, and addition includes the loose stock.",makeData(e){const a={crates:e.int(2,8),perCrate:e.int(3,9),loose:e.int(1,12)};return{data:a,answer:a.crates*a.perCrate+a.loose}},python:'answer = data["crates"] * data["perCrate"] + data["loose"]',javascript:"const answer = data.crates * data.perCrate + data.loose;"})];function ae(e,a,t){const n=e.start,i=e.cells.filter(([r,s])=>(r+s)%2===0&&Math.abs(r-n[0])+Math.abs(s-n[1])<=8);for(const[r,s]of i.slice(0,t).entries())S(e,"enemy",s,"moth-"+r,{ai:"guard",health:a.int(2,5),damage:1});return Math.min(t,i.length)}const Se=[{id:"seedcatchers",title:"The Seedcatcher’s Run",concept:"While loops",archetype:"collection",adaptive:!0,variants:14,brief:"Frost scattered the seed lanterns across the nursery. Keep collecting while a lantern remains, then carry the seeds to the frontier gate.",objectives:["Collect every seed shard.","Reach the nursery exit."],learningObjective:"Refresh a query inside a while loop so the loop can finish.",allowedMethods:[...T,"findNearestItem"],starter:w(`seed = hero.findNearestItem()
while seed:
    # Travel to this seed, then look again.
    break`,`let seed = hero.findNearestItem();
while (seed) {
  // Travel to this seed, then look again.
  break;
}`),solutions:f(`seed = hero.findNearestItem()
while seed:
    hero.moveXY(seed.x, seed.y)
    seed = hero.findNearestItem()`,`let seed = hero.findNearestItem();
while (seed) {
  hero.moveXY(seed.x, seed.y);
  seed = hero.findNearestItem();
}`),hints:y("A loop can repeat until a search stops finding seeds.","Search after each pickup. The old target still points at the tile you just visited.","hero.findNearestItem() returns an item or an empty result. Its x and y work with hero.moveXY().","Find a seed. While it exists, walk to it and find another one. Finally walk to the exit.","Put seed = hero.findNearestItem() inside the loop after the move.","Each pickup reduces the number of remaining seeds. A new search eventually yields an empty value, ending the loop. Then move to the exit from hero.getData()."),world(e,a){const t=C(e,a),n=m(e,a,2,6);return t.cells.slice(0,n).forEach((i,r)=>S(t,"shard",i,"seed-"+r)),{...t,goals:[M("shard",n),b],budget:210}}},{id:"moth-watch",title:"Moth Watch",concept:"Repeating combat actions",archetype:"combat",adaptive:!0,variants:14,brief:"Paper moths have nested in the west watchtower. Call the search anew after each strike until the tower is clear.",objectives:["Defeat every watchtower moth.","Ring the watch at the exit."],learningObjective:"Use a fresh enemy query as a loop condition.",allowedMethods:[...T,...G],starter:w(`moth = hero.findNearestEnemy()
# Keep striking while a moth remains.`,`let moth = hero.findNearestEnemy();
// Keep striking while a moth remains.`),solutions:f(`moth = hero.findNearestEnemy()
while moth:
    hero.attack(moth)
    moth = hero.findNearestEnemy()`,`let moth = hero.findNearestEnemy();
while (moth) {
  hero.attack(moth);
  moth = hero.findNearestEnemy();
}`),hints:y("The number of moths varies between watches.","Choose one live target for each strike. Search again when the strike finishes.","hero.findNearestEnemy() gives a live target for hero.attack(target).","Search, strike while a target remains, search again, leave the tower.","Try refreshing moth on the last line inside the loop.","A moth can need more than one hit, and a defeated moth disappears from the search. One search-and-strike loop handles both cases."),world(e,a){const t=V(e,a),n=ae(t,e,m(e,a,2,4));return{...t,goals:[K(n),b],budget:180}}},v({id:"weather-vane",title:"The Weather Vane",concept:"Boolean branches",archetype:"puzzle",dispatch:!0,variants:4,brief:"The reed ferry must choose one of three landing lights before the weather closes in.",fields:"Each watch reports two flags, flood and wind. Choose seal 2 during a flood, seal 1 for wind alone, and seal 0 in calm weather.",focus:"Use an ordered if/else decision when one condition takes priority.",task:"Transmit the correct landing index.",strategy:"A flood overrides the wind report. Check it first.",outline:"Test flood, otherwise test wind, otherwise choose calm. Deliver the chosen number.",partial:"Start with the flood case and assign answer = 2.",explanation:"Checking flood first handles simultaneous hazards correctly. The remaining branches distinguish wind from calm weather.",makeData(e){const a={flood:e.int(0,2)===0,wind:e.int(0,1)===1};return{data:a,answer:a.flood?2:a.wind?1:0,postCount:3}},python:`if data["flood"]:
    answer = 2
elif data["wind"]:
    answer = 1
else:
    answer = 0`,javascript:`let answer = 0;
if (data.flood) answer = 2;
else if (data.wind) answer = 1;`}),v({id:"first-harvest",title:"The First Harvest",concept:"Counters and thresholds",archetype:"resource",brief:"The nursery owes the river villages a full seed shipment. Determine the first day its stores can meet the promise.",fields:"harvests lists positive daily yields. quota is the promised total. Count days starting at one.",focus:"Accumulate a running total until it reaches a target.",task:"Transmit the first day on which the cumulative harvest meets quota.",strategy:"Track both the total grown and the number of days used.",outline:"While the total is below quota, add the next harvest and advance the day.",partial:"Keep total = 0 and index = 0 before entering the loop.",explanation:"Read harvests[index] before incrementing index. When the loop stops, index counts the contributing days, including the final one.",makeData(e,a){const t=e.numbers(m(e,a,5,12),2,11),n=e.int(1,t.length),i=t.slice(0,n-1).reduce((r,s)=>r+s,0);return{data:{harvests:t,quota:i+e.int(1,t[n-1])},answer:n}},python:`answer = 0
total = 0
while total < data["quota"]:
    total += data["harvests"][answer]
    answer += 1`,javascript:`let answer = 0, total = 0;
while (total < data.quota) {
  total += data.harvests[answer];
  answer++;
}`}),{id:"reed-courier",title:"The Reed Courier",concept:"Persistent orders",archetype:"escort",adaptive:!0,variants:14,brief:"A courier carries the original frontier charter. Give the courier a destination, then advance the watch while the charter is in transit.",objectives:["Guide the courier safely to the marked exit."],learningObjective:"Issue an order once and advance simulation time while it executes.",allowedMethods:["getData","findFriends","command","wait","getTick"],starter:w(`courier = hero.findFriends()[0]
arch = hero.getData()["exit"]
# Order the courier to move to arch.`,`const courier = hero.findFriends()[0];
const arch = hero.getData().exit;
// Order the courier to move to arch.`),solutions:f(`courier = hero.findFriends()[0]
arch = hero.getData()["exit"]
hero.command(courier, "move", arch)
hero.wait(90)`,`const courier = hero.findFriends()[0];
const arch = hero.getData().exit;
hero.command(courier, "move", arch);
hero.wait(90);`,!1),hints:y("Allies can keep following an order after your code reaches the next line.","Choose the courier from the friendly units and use the exit record as its destination.",'hero.command(unit, "move", target) orders an ally to travel. hero.wait(ticks) advances time.',"Read the friend, read the exit, issue the order, wait for the journey.","The first friend is hero.findFriends()[0].","The courier advances on each tick. A single persistent movement order followed by enough waiting delivers the charter."),world(e,a){const t=C(e,a),n=new Set([t.start.join(",")]),i=t.cells.find(r=>P(t.map,r,t.exit,n).length>3);return S(t,"ally",i??t.cells[0],"charter-courier"),{...t,goals:[{type:"escort",target:"charter-courier",...E(t.exit)}],budget:95}}},v({id:"ferry-load",title:"The Ferry Load",concept:"Loop guards",archetype:"resource",brief:"Passengers must board in queue order. The ferry leaves as soon as the next pack would exceed its load limit.",fields:"packs gives the waiting weights in order. limit is the maximum total allowed.",focus:"Test an array boundary before reading the next value.",task:"Transmit how many leading packs fit without skipping anyone.",strategy:"Keep a running weight. Stop before adding the first pack that would exceed the limit.",outline:"While there is a next pack and its addition stays within the limit, accept it and advance.",partial:"Check index < len(packs) in Python or index < packs.length in JavaScript before accessing packs[index].",explanation:"The first failed weight test ends the queue. Testing the boundary first also handles the case where every pack fits.",makeData(e,a){const t=e.numbers(m(e,a,5,12),2,14),n=e.int(1,t.reduce((s,o)=>s+o)+4);let i=0,r=0;for(const s of t){if(r+s>n)break;r+=s,i++}return{data:{packs:t,limit:n},answer:i}},python:`packs = data["packs"]
answer = 0
weight = 0
while answer < len(packs) and weight + packs[answer] <= data["limit"]:
    weight += packs[answer]
    answer += 1`,javascript:`let answer = 0, weight = 0;
while (answer < data.packs.length && weight + data.packs[answer] <= data.limit) {
  weight += data.packs[answer++];
}`}),{id:"lantern-drill",title:"The Lantern Drill",concept:"Nested repetition",archetype:"navigation",adaptive:!0,variants:14,brief:"A surveyor recorded the path in runs. Each entry in data.runs contains a direction (N, E, S or W) and the number of tiles to walk.",objectives:["Decode the runs and reach the exit using one-tile movement."],learningObjective:"Repeat a direction the requested number of times, then read the next instruction.",allowedMethods:["getData",...z],starter:w(`runs = hero.getData()["runs"]
# Follow every [direction, length] pair.`,`const runs = hero.getData().runs;
// Follow every [direction, length] pair.`),solutions:f(`runs = hero.getData()["runs"]
i = 0
while i < len(runs):
    direction, left = runs[i]
    while left > 0:
        if direction == "N": hero.moveUp()
        elif direction == "S": hero.moveDown()
        elif direction == "E": hero.moveRight()
        else: hero.moveLeft()
        left -= 1
    i += 1`,`const runs = hero.getData().runs;
let i = 0;
while (i < runs.length) {
  const [direction, length] = runs[i++];
  let left = length;
  while (left-- > 0) {
    if (direction === "N") hero.moveUp();
    else if (direction === "S") hero.moveDown();
    else if (direction === "E") hero.moveRight();
    else hero.moveLeft();
  }
}`,!1),hints:y("One instruction can represent many identical steps.","Use one counter for the current instruction and another for its remaining tile count.","hero.getData() supplies runs. Move with hero.moveUp(), moveRight(), moveDown() and moveLeft().","For each pair, repeat its direction exactly its length times.","A north run of length two means calling hero.moveUp() twice.","The inner loop consumes one run, while the outer loop advances to the next. The route changes between surveys."),world(e,a){const t=C(e,a),n=P(t.map,t.start,t.exit),i=[];for(let r=1;r<n.length;r++){const[s,o]=n[r],[h,l]=n[r-1],c=s>h?"E":s<h?"W":o>l?"S":"N";i.at(-1)?.[0]===c?i.at(-1)[1]++:i.push([c,1])}return t.data.runs=i,{...t,goals:[b],budget:n.length+3}}},{id:"last-watch",title:"The Last Watch",concept:"Conditional defense",archetype:"defense",adaptive:!0,variants:14,review:!0,brief:"Keep the flood bell safe for the length of the watch. During each tick, strike a nearby moth when one remains, otherwise hold your ground.",objectives:["Clear the moth patrol.","Hold the bell for the full watch in data.watch."],learningObjective:"Combine a time condition with a choice between combat and waiting.",allowedMethods:["getData","getTick","wait",...G],starter:w(`watch = hero.getData()["watch"]
# Stay on duty until the watch ends.`,`const watch = hero.getData().watch;
// Stay on duty until the watch ends.`),solutions:f(`watch = hero.getData()["watch"]
while hero.getTick() < watch or hero.findNearestEnemy():
    target = hero.findNearestEnemy()
    if target: hero.attack(target)
    else: hero.wait(1)`,`const watch = hero.getData().watch;
while (hero.getTick() < watch || hero.findNearestEnemy()) {
  const target = hero.findNearestEnemy();
  if (target) hero.attack(target);
  else hero.wait(1);
}`,!1),hints:y("A defender has something to do even when there is nothing to attack.","Use the current tick and the presence of enemies to decide when to finish.","hero.getTick(), hero.findNearestEnemy(), hero.attack(target) and hero.wait(1) are available.","While the watch is unfinished or a moth lives, attack the nearest moth if possible and wait otherwise.","In the empty-target branch, call hero.wait(1) so time advances.","Queries alone do not advance simulation time. Both branches take a real action, which lets the watch end after the patrol is cleared."),world(e,a){const t=V(e,a),n=ae(t,e,m(e,a,2,4));return t.data.watch=e.int(16,32),{...t,goals:[K(n),{type:"survive",count:t.data.watch}],budget:170}}}],Me=[{id:"brass-procession",title:"The Brass Procession",concept:"For loops and lists",archetype:"navigation",adaptive:!0,variants:14,brief:"Brass survey posts mark the caravan road. data.posts is a list of coordinate records. Light every post and return to the exit.",objectives:["Light all survey beacons by walking onto them.","Reach the caravan gate."],learningObjective:"Visit each record in a list with a for loop.",allowedMethods:T,starter:w(`posts = hero.getData()["posts"]
for post in posts:
    # Use the coordinates of this post.
    pass`,`const posts = hero.getData().posts;
for (const post of posts) {
  // Use the coordinates of this post.
}`),solutions:f(`for post in hero.getData()["posts"]:
    hero.moveXY(post["x"], post["y"])`,`for (const post of hero.getData().posts) {
  hero.moveXY(post.x, post.y);
}`),hints:y("The same operation applies to every record in the list.","At each iteration, post holds just one coordinate record.","hero.getData() supplies posts and exit. Walking onto a beacon with hero.moveXY() lights it.","For each post, move to its x and y. After the loop, go to the exit.",'Inside the Python loop, read post["x"] and post["y"].',"An iteration variable is replaced by the next list element automatically. The same loop lights any number of beacons."),world(e,a){const t=C(e,a),n=t.cells.slice(0,m(e,a,3,6));return t.data.posts=n.map(E),n.forEach((i,r)=>S(t,"beacon",i,"brass-"+r)),{...t,goals:[Z("beacon",n.length),b],budget:230}}},v({id:"foundry-toll",title:"The Foundry Toll",concept:"Parallel lists",archetype:"resource",brief:"A toll keeper prices each wagon by its unique metal grade. Reconstruct the caravan’s full invoice.",fields:"weights and rates have matching indices. Each wagon costs its weight times its rate.",focus:"Pair values from two lists using a shared index.",task:"Transmit the total invoice.",strategy:"Walk along the indices and add one corresponding product at a time.",outline:"Start at zero. For every index i, add weights[i] times rates[i].",partial:'Use range(len(data["weights"])) or a loop from zero through data.weights.length - 1.',explanation:"The index links each wagon to its own rate. Multiplying the two overall sums would charge unrelated wagons at each other’s rates.",makeData(e,a){const t=m(e,a,4,10),n=e.numbers(t,2,12),i=e.numbers(t,1,7);return{data:{weights:n,rates:i},answer:n.reduce((r,s,o)=>r+s*i[o],0)}},python:`answer = 0
for i in range(len(data["weights"])):
    answer += data["weights"][i] * data["rates"][i]`,javascript:`let answer = 0;
for (let i = 0; i < data.weights.length; i++) answer += data.weights[i] * data.rates[i];`}),v({id:"vesper-wells",title:"The Vesper Wells",concept:"Minimum-cost selection",archetype:"optimization",dispatch:!0,brief:"The driest caravan must choose a well using travel and pumping costs.",fields:"wells lists [outbound, return, pump] costs. Pick the lowest total, breaking ties at the lowest index.",focus:"Track the best index as candidate costs arrive.",task:"Transmit the cheapest well’s zero-based index.",strategy:"Remember both the cheapest cost so far and the index that supplied it.",outline:"Measure each well, replace the winner only on a strictly lower total, then deliver its index.",partial:"A helper such as cost(well) can add the three entries in a well record.",explanation:"Initializing from well zero gives a valid candidate. Updating only on a smaller cost preserves the earliest member of a tie.",makeData(e,a){const t=Array.from({length:m(e,a,3,6)},()=>e.numbers(3,1,13)),n=t.map(i=>i.reduce((r,s)=>r+s));return{data:{wells:t},answer:n.indexOf(Math.min(...n)),postCount:t.length}},python:`def cost(well):
    return well[0] + well[1] + well[2]
answer = 0
for i in range(1, len(data["wells"])):
    if cost(data["wells"][i]) < cost(data["wells"][answer]):
        answer = i`,javascript:`function cost(well) { return well[0] + well[1] + well[2]; }
let answer = 0;
for (let i = 1; i < data.wells.length; i++) {
  if (cost(data.wells[i]) < cost(data.wells[answer])) answer = i;
}`}),v({id:"canvas-cut",title:"The Canvas Cut",concept:"Functions and integer division",archetype:"resource",brief:"Dust tears each awning separately. Count the lengths of canvas needed for the repair crew.",fields:"lengths lists awning lengths. A roll covers width units. Leftovers from one awning cannot be shared with another.",focus:"Define a small function for rounding a quotient upward.",task:"Transmit the total whole rolls for all awnings.",strategy:"Round each individual awning’s roll count upward before adding it to the total.",outline:"Define rolls(length). For every length, add rolls(length).",partial:"For positive integers, (length + width - 1) // width rounds upward in Python.",explanation:"The last partly covered patch still consumes a roll. The helper applies this rule once per awning, including when the length divides exactly.",makeData(e,a){const t=e.int(3,8),n=e.numbers(m(e,a,4,10),2,40);return{data:{width:t,lengths:n},answer:n.reduce((i,r)=>i+Math.ceil(r/t),0)}},python:`def rolls(length):
    return (length + data["width"] - 1) // data["width"]
answer = 0
for length in data["lengths"]:
    answer += rolls(length)`,javascript:`function rolls(length) { return Math.ceil(length / data.width); }
let answer = 0;
for (const length of data.lengths) answer += rolls(length);`}),v({id:"seal-reader",title:"The Seal Reader",concept:"Ordered accumulation",archetype:"puzzle",brief:"The oasis seal must hear the sound of its name in order. Reconstruct the rolling mark used by the old guild.",fields:"marks is a row of digits. Start at zero and, for each digit, multiply the current mark by seven, add the digit, then take the remainder modulo 97.",focus:"Update an accumulator whose value depends on the order of inputs.",task:"Transmit the final guild mark.",strategy:"Reduce the running mark after every digit.",outline:"Set mark to zero. For each digit, update mark to (7 × mark + digit) modulo 97.",partial:"The remainder operator is %. Keep only one running value.",explanation:"Each digit changes the arithmetic state inherited by the next digit. The remainder keeps the result between zero and 96.",makeData(e,a){const t=e.numbers(m(e,a,5,11),0,9);return{data:{marks:t},answer:t.reduce((n,i)=>(7*n+i)%97,0)}},python:`answer = 0
for digit in data["marks"]:
    answer = (7 * answer + digit) % 97`,javascript:`let answer = 0;
for (const digit of data.marks) answer = (7 * answer + digit) % 97;`}),{id:"glass-sentinels",title:"The Glass Sentinels",concept:"Selecting a live target",archetype:"combat",adaptive:!0,variants:14,brief:"A single cracked sentinel holds the gate’s resonance. Find the sentinel with the lowest health, speak its id, defeat it and reach the arch. Health values are distinct.",objectives:["Identify the weakest enemy by speaking its id.","Defeat the chosen sentinel.","Enter the arch."],learningObjective:"Scan world entities and retain the one with the smallest property.",allowedMethods:[...T,"findEnemies","attack","say"],starter:w(`guards = hero.findEnemies()
# Preserve the guard with the lowest health.`,`const guards = hero.findEnemies();
// Preserve the guard with the lowest health.`),solutions:f(`guards = hero.findEnemies()
chosen = guards[0]
for guard in guards:
    if guard.health < chosen.health:
        chosen = guard
hero.say(chosen.id)
while any(guard.id == chosen.id for guard in hero.findEnemies()):
    hero.attack(chosen)`,`const guards = hero.findEnemies();
let chosen = guards[0];
for (const guard of guards) if (guard.health < chosen.health) chosen = guard;
hero.say(chosen.id);
while (hero.findEnemies().some(guard => guard.id === chosen.id)) hero.attack(chosen);`),hints:y("The cracked sentinel has the smallest current health.","Compare every candidate to the best candidate already seen.","hero.findEnemies() returns records with id and health. hero.say() identifies your selection and hero.attack() strikes it.","Find the smallest-health guard, speak its id, strike until defeated, then leave.","Start chosen with the first member of the enemy list.","Holding the winning guard record lets the same program name and fight it. Other guards stay still, so only the cracked sentinel needs to fall."),world(e,a){const t=V(e,a),n=m(e,a,3,5),i=e.shuffle([2,3,4,5,6,7,8]).slice(0,n),o=t.cells.filter(([h,l])=>h>=3&&h<t.map[0].length-3&&l>1&&l<t.map.length-2&&(h+l)%2===0).slice(0,n).map((h,l)=>S(t,"enemy",h,"glass-"+l,{ai:"idle",health:i[l]})).reduce((h,l)=>h.health<l.health?h:l);return{...t,goals:[R(o.id),{type:"defeat",target:o.id},b],budget:130}}},v({id:"cistern-ridge",title:"The Cistern Ridge",concept:"Successive differences",archetype:"optimization",brief:"Pack animals drink on every uphill stretch of the ridge. Calculate the water needed for the whole crossing.",fields:"heights lists elevations in travel order. Each unit of rise needs one unit of water. Flat and downhill stretches cost zero.",focus:"Compare neighboring values while traversing a sequence.",task:"Transmit the total ascent.",strategy:"Compare each height with the previous one and add only positive differences.",outline:"Begin at index one. For each next height, add its rise if positive.",partial:"rise = heights[i] - heights[i - 1] compares one pair.",explanation:"Each edge of the route contributes independently. Skipping flat and downhill edges counts exactly the uphill distance.",makeData(e,a){const t=e.numbers(m(e,a,5,12),1,28);return{data:{heights:t},answer:t.reduce((n,i,r)=>n+(r?Math.max(0,i-t[r-1]):0),0)}},python:`heights = data["heights"]
answer = 0
for i in range(1, len(heights)):
    answer += max(0, heights[i] - heights[i - 1])`,javascript:`let answer = 0;
for (let i = 1; i < data.heights.length; i++) answer += Math.max(0, data.heights[i] - data.heights[i - 1]);`}),v({id:"trade-winds",title:"The Trade Winds",concept:"Function decomposition",archetype:"resource",review:!0,brief:"A convoy pays two tariffs for every signed contract. Write a price function that the quartermaster can reuse.",fields:"Each contract is [units, unitPrice, fragile]. Add a handling fee of 3 for every fragile contract, then a flat stamp of 2 for every contract.",focus:"Separate one record’s calculation from a loop over the full ledger.",task:"Transmit the total stamped contract value.",strategy:"Compute one contract’s base price and both additions inside a helper.",outline:"Define price(contract), add that result for every contract, transmit and leave.",partial:"The base for a contract is contract[0] * contract[1].",explanation:"The fragile flag changes only its own fee, while the stamp applies to each record. A helper makes these two rules easy to check.",makeData(e,a){const t=Array.from({length:m(e,a,3,9)},()=>[e.int(1,12),e.int(2,8),e.int(0,1)===1]);return{data:{contracts:t},answer:t.reduce((n,[i,r,s])=>n+i*r+2+(s?3:0),0)}},python:`def price(contract):
    cost = contract[0] * contract[1] + 2
    if contract[2]: cost += 3
    return cost
answer = 0
for contract in data["contracts"]:
    answer += price(contract)`,javascript:`function price(c) { return c[0] * c[1] + 2 + (c[2] ? 3 : 0); }
let answer = 0;
for (const c of data.contracts) answer += price(c);`})],_=["rowan","lark","moss","flint","star","reel","heron","vale"];function ne(e,a){const t=Array.from({length:a},(i,r)=>Array.from({length:e},(s,o)=>!o||!r||o===e-1||r===a-1?"#":".")),n=[e-2,a-2];return t[n[1]][n[0]]="E",{map:t.map(i=>i.join("")),start:[1,1],exit:n,entities:[],data:{exit:E(n)}}}const Ee=[v({id:"house-register",title:"The House Register",concept:"Dictionary lookup",archetype:"puzzle",brief:"The archive seals arrivals with a two-stage house code. Follow the registry entries for today’s courier.",fields:"courier is a name. houses maps courier names to houses, and codes maps houses to numeric seals.",focus:"Use one dictionary lookup as the key for a second lookup.",task:"Transmit the seal number of the courier’s house.",strategy:"Find the courier’s house before looking up its seal.",outline:"Read courier, look up its house, look up that house’s code, transmit the code.",partial:'In Python, house = data["houses"][data["courier"]] performs the first lookup.',explanation:"Each map encodes one relationship. The courier name gives a house key that is valid in the codes map.",makeData(e,a){const t=e.shuffle(["nilo","orla","fenn","vasha","miri","tavi","oren","roka"]).slice(0,m(e,a,4,8)),n=Object.fromEntries(t.map(s=>[s,e.pick(_)])),i=Object.fromEntries(_.map((s,o)=>[s,o*11+e.int(1,9)])),r=e.pick(t);return{data:{courier:r,houses:n,codes:i},answer:i[n[r]]}},python:`house = data["houses"][data["courier"]]
answer = data["codes"][house]`,javascript:`const house = data.houses[data.courier];
const answer = data.codes[house];`}),{id:"lantern-gallery",title:"The Lantern Gallery",concept:"Nested loops over a grid",archetype:"collection",adaptive:!0,variants:14,brief:"A tiled ice mosaic contains unlit lamps. data.lamps is a rectangular matrix. A 1 at row r, column c marks a beacon at world (c + 2, r + 2).",objectives:["Light every marked lamp in the matrix.","Reach the exit."],learningObjective:"Translate row and column indices into world coordinates.",allowedMethods:T,starter:w(`lamps = hero.getData()["lamps"]
# Scan row indices first, then columns.`,`const lamps = hero.getData().lamps;
// Scan row indices first, then columns.`),solutions:f(`lamps = hero.getData()["lamps"]
for r in range(len(lamps)):
    for c in range(len(lamps[r])):
        if lamps[r][c]: hero.moveXY(c + 2, r + 2)`,`const lamps = hero.getData().lamps;
for (let r = 0; r < lamps.length; r++) {
  for (let c = 0; c < lamps[r].length; c++) {
    if (lamps[r][c]) hero.moveXY(c + 2, r + 2);
  }
}`),hints:y("A matrix is a list of rows, each holding a list of cells.","Work left to right inside each row before advancing to the next row.","Read lamps through hero.getData(), then use hero.moveXY(column + 2, row + 2) for lit matrix entries.","Visit each row. Visit each cell of that row. When its value is one, move to its mapped world tile.","The matrix access is lamps[r][c], but the hero coordinates begin with c.","The two nested loops visit every coordinate exactly once. The two-tile offset converts mosaic coordinates to room coordinates."),world(e,a){const t=m(e,a,4,7),n=m(e,a,3,5),i=ne(t+4,n+4),r=e.shuffle(Array.from({length:t*n},(s,o)=>o)).slice(0,e.int(3,8));i.data.lamps=Array.from({length:n},()=>Array(t).fill(0));for(const s of r){const o=s%t,h=Math.floor(s/t);i.data.lamps[h][o]=1,S(i,"beacon",[o+2,h+2],"lamp-"+s)}return{...i,goals:[Z("beacon",r.length),b],budget:135}}},v({id:"coal-ledger",title:"The Coal Ledger",concept:"Grouping records",archetype:"resource",brief:"Three foundries share the same loading dock. Restore the dock ledger with a total for every foundry.",fields:"deliveries lists [foundry, weight] pairs. Send a dictionary or object whose keys are the foundries that occur and whose values are their total weights.",focus:"Group repeated labels by building a dictionary of running totals.",task:"Transmit the per-foundry totals as one record.",strategy:"When a foundry first appears, initialize its total to zero before adding its load.",outline:"Start an empty map. For each pair, add weight under the foundry key.",partial:"In Python, totals.get(name, 0) supplies zero for a new key.",explanation:"The dictionary combines shipments regardless of their order. Keys absent from the shipments need no entry.",makeData(e,a){const t=Array.from({length:m(e,a,5,12)},()=>[e.pick(["ash","slate","brine","gale"]),e.int(1,13)]),n={};for(const[i,r]of t)n[i]=(n[i]??0)+r;return{data:{deliveries:t},answer:n}},python:`answer = {}
for name, weight in data["deliveries"]:
    answer[name] = answer.get(name, 0) + weight`,javascript:`const answer = {};
for (const [name, weight] of data.deliveries) answer[name] = (answer[name] || 0) + weight;`}),{id:"silver-convoy",title:"The Silver Convoy",concept:"Multi-unit coordination",archetype:"unit command",adaptive:!0,variants:14,brief:"The archivists carry different keys to their own lockrooms. data.rooms maps each friendly unit id to the coordinate record it must reach.",objectives:["Order every archivist to their assigned lockroom.","Carry the convoy charter to the exit."],learningObjective:"Join an entity list with a destination dictionary to coordinate multiple units.",allowedMethods:[...T,"findFriends","command","wait"],starter:w(`rooms = hero.getData()["rooms"]
for ally in hero.findFriends():
    # Look up this ally’s room.
    pass`,`const rooms = hero.getData().rooms;
for (const ally of hero.findFriends()) {
  // Look up this ally’s room.
}`),solutions:f(`rooms = hero.getData()["rooms"]
for ally in hero.findFriends():
    hero.command(ally, "move", rooms[ally.id])
hero.wait(25)`,`const rooms = hero.getData().rooms;
for (const ally of hero.findFriends()) hero.command(ally, "move", rooms[ally.id]);
hero.wait(25);`),hints:y("Each ally needs its own destination.","Use the ally id as the key in rooms.",'hero.findFriends() lists your crew. hero.command(ally, "move", rooms[ally.id]) assigns a destination.',"Read rooms, assign each ally its own coordinate, wait for arrivals, then travel to the exit.","rooms[ally.id] is already the whole target record, so it can be passed directly to the command.","The units act concurrently on persistent orders. A shared dictionary keeps the unit-to-room pairing correct when the convoy changes."),world(e,a){const t=m(e,a,2,5),n=e.int(9,13),i=ne(n,t+4),r=e.shuffle(_).slice(0,t),s=[];i.data.rooms={},r.forEach((h,l)=>{const c=l+2,d=S(i,"ally",[e.int(1,3),c],h),u={x:e.int(5,n-2),y:c};i.data.rooms[h]=u,s.push({type:"escort",target:d.id,...u})});const o=s.map(h=>"Guide "+h.target+" to the lockroom at ("+h.x+", "+h.y+").");return{...i,goals:[...s,b],objectives:[...o,"Carry the convoy charter to the exit."],budget:100}}},v({id:"frost-stencil",title:"The Frost Stencil",concept:"Matrix transpose",archetype:"puzzle",brief:"A lens maker mounted an etched glass plate sideways. Rewrite the stencil so the rows become columns.",fields:"grid is a rectangular matrix of integers. Transmit its transpose as a list of lists.",focus:"Construct a new matrix with interchanged row and column indices.",task:"Transmit the transposed stencil.",strategy:"Make one output row for each column of the input.",outline:"For each input column c, build a row by reading grid[r][c] for every input row r.",partial:"A matrix with three rows and five columns transposes to five rows with three entries each.",explanation:"The outer loop walks the old columns and the inner loop walks the old rows. This places every grid[r][c] at output[c][r].",makeData(e,a){const t=m(e,a,3,6),n=e.int(2,5),i=Array.from({length:n},()=>e.numbers(t,0,9));return{data:{grid:i},answer:Array.from({length:t},(r,s)=>i.map(o=>o[s]))}},python:`grid = data["grid"]
answer = []
for c in range(len(grid[0])):
    column = []
    for row in grid: column.append(row[c])
    answer.append(column)`,javascript:`const grid = data.grid, answer = [];
for (let c = 0; c < grid[0].length; c++) {
  const column = [];
  for (const row of grid) column.push(row[c]);
  answer.push(column);
}`}),v({id:"bell-pairs",title:"The Bell Pairs",concept:"Unordered pairs",archetype:"puzzle",brief:"Two bells can resonate when their pitches sum to the tower’s tuning number. Count the distinct pairs of bells.",fields:"pitches lists individual bell pitches, possibly repeated. tone is the target sum. Index pairs count once and a bell cannot pair with itself.",focus:"Use nested loops that visit each unordered pair once.",task:"Transmit the number of resonant pairs.",strategy:"For each first index i, examine only later indices for the second bell.",outline:"Loop i, loop j from i + 1, count matches to tone.",partial:"The second Python range begins at i + 1. Two equal values in different positions can form a pair.",explanation:"Restricting j to later bells excludes self-pairs and prevents counting the same two positions in reverse order.",makeData(e,a){const t=e.numbers(m(e,a,6,14),1,11),n=t[0]+t[1];let i=0;return t.forEach((r,s)=>t.slice(s+1).forEach(o=>{r+o===n&&i++})),{data:{pitches:t,tone:n},answer:i}},python:`pitches = data["pitches"]
answer = 0
for i in range(len(pitches)):
    for j in range(i + 1, len(pitches)):
        if pitches[i] + pitches[j] == data["tone"]: answer += 1`,javascript:`const p = data.pitches;
let answer = 0;
for (let i = 0; i < p.length; i++) {
  for (let j = i + 1; j < p.length; j++) if (p[i] + p[j] === data.tone) answer++;
}`}),v({id:"snow-line",title:"The Snow Line",concept:"Grid neighborhoods",archetype:"defense",brief:"The north wall needs one brace for every side of an ice field exposed to air.",fields:"ice is a rectangular grid of 0 (air) and 1 (ice). Outside the grid is air. Count exposed sides of all ice tiles using four directions.",focus:"Check grid boundaries before looking up orthogonal neighbors.",task:"Transmit the total number of braces.",strategy:"An ice cell contributes one brace for each orthogonal neighbor that is air or outside the grid.",outline:"For each ice cell, test north, east, south and west. Increment the count for every exposed side.",partial:"A single isolated ice cell contributes four braces.",explanation:"An edge shared by two ice cells is internal. Applying the four tests to each occupied cell counts all exterior and hole-boundary sides exactly once.",makeData(e,a){const t=m(e,a,4,7),n=e.int(3,6),i=Array.from({length:n},()=>e.numbers(t,0,1));let r=0;return i.forEach((s,o)=>s.forEach((h,l)=>{if(h)for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]])i[o+d]?.[l+c]||r++})),{data:{ice:i},answer:r}},python:`ice = data["ice"]
answer = 0
for y in range(len(ice)):
    for x in range(len(ice[y])):
        if not ice[y][x]: continue
        for dx, dy in [(1,0),(-1,0),(0,1),(0,-1)]:
            a, b = x + dx, y + dy
            if a < 0 or b < 0 or b >= len(ice) or a >= len(ice[b]) or not ice[b][a]: answer += 1`,javascript:`const ice = data.ice;
let answer = 0;
for (let y = 0; y < ice.length; y++) for (let x = 0; x < ice[y].length; x++) {
  if (!ice[y][x]) continue;
  for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
    const row = ice[y+dy];
    if (!row || !row[x+dx]) answer++;
  }
}`}),v({id:"crew-seals",title:"The Crew Seals",concept:"Predicate functions",archetype:"unit command",dispatch:!0,review:!0,brief:"An archivist needs a crew licensed in both climbing and repair. Dispatch the earliest crew that meets both requested ratings.",fields:"teams lists records with climb and repair. need gives the two minimum ratings. At least one team meets both.",focus:"Separate eligibility tests into a reusable two-condition predicate.",task:"Transmit the first eligible team’s index.",strategy:"A team qualifies only when each rating meets its own minimum. Preserve the first qualifying index.",outline:"Define qualifies(team), scan in order, stop on the first passing team.",partial:'Check team["climb"] >= need["climb"] and then check repair.',explanation:"A strong climbing score cannot replace a weak repair score. Breaking on the first successful predicate settles the stated tie rule.",makeData(e,a){const t=m(e,a,3,6),n={climb:e.int(3,8),repair:e.int(3,8)},i=Array.from({length:t},()=>({climb:e.int(1,9),repair:e.int(1,9)}));return i[e.int(0,t-1)]={climb:n.climb+1,repair:n.repair},{data:{teams:i,need:n},answer:i.findIndex(r=>r.climb>=n.climb&&r.repair>=n.repair),postCount:t}},python:`need = data["need"]
def qualifies(t):
    return t["climb"] >= need["climb"] and t["repair"] >= need["repair"]
for answer in range(len(data["teams"])):
    if qualifies(data["teams"][answer]): break`,javascript:`function qualifies(t) { return t.climb >= data.need.climb && t.repair >= data.need.repair; }
let answer = 0;
while (!qualifies(data.teams[answer])) answer++;`})];function pe(e,a){return!a||a<3&&e.int(0,3)===0?e.int(1,12):Array.from({length:e.int(2,3)},()=>pe(e,a-1))}const Ce=`data = hero.getData()
tiles = hero.getMap()
start = (data["start"]["x"], data["start"]["y"])
end = (data["exit"]["x"], data["exit"]["y"])
queue = [(start, "")]
seen = {start}
head = 0
while head < len(queue):
    (x, y), path = queue[head]
    head += 1
    if (x, y) == end: break
    for dx, dy, direction in [(1,0,"E"),(-1,0,"W"),(0,1,"S"),(0,-1,"N")]:
        nx, ny = x + dx, y + dy
        if 0 <= ny < len(tiles) and 0 <= nx < len(tiles[ny]) and tiles[ny][nx] not in "#~" and (nx, ny) not in seen:
            seen.add((nx, ny))
            queue.append(((nx, ny), path + direction))
for direction in path:
    if direction == "E": hero.moveRight()
    elif direction == "W": hero.moveLeft()
    elif direction == "N": hero.moveUp()
    else: hero.moveDown()`,qe=`const data = hero.getData(), tiles = hero.getMap();
const queue = [[data.start.x, data.start.y, ""]];
const seen = new Set([data.start.x + "," + data.start.y]);
const directions = [[1,0,"E"],[-1,0,"W"],[0,1,"S"],[0,-1,"N"]];
let path = "";
for (let head = 0; head < queue.length; head++) {
  const [x, y, trail] = queue[head];
  if (x === data.exit.x && y === data.exit.y) { path = trail; break; }
  for (const [dx, dy, step] of directions) {
    const nx = x + dx, ny = y + dy, key = nx + "," + ny;
    if (tiles[ny] && tiles[ny][nx] && !"#~".includes(tiles[ny][nx]) && !seen.has(key)) {
      seen.add(key); queue.push([nx, ny, trail + step]);
    }
  }
}
for (const step of path) {
  if (step === "E") hero.moveRight();
  else if (step === "W") hero.moveLeft();
  else if (step === "N") hero.moveUp();
  else hero.moveDown();
}`,Fe=[v({id:"star-order",title:"The Order of Stars",concept:"Stable sorting",archetype:"optimization",brief:"The observatory requests telescope time by night. Preserve filing order for observations scheduled on the same night.",fields:"orders is a list of [id, night] pairs. Return the ids sorted by ascending night, keeping original order in a tie.",focus:"Use a stable ordering to preserve the meaning of ties.",task:"Transmit the ordered list of observation ids.",strategy:"Insert each new order after earlier orders with the same night.",outline:"Build a sorted list by moving an order left only while the preceding night is larger.",partial:"Compare with > rather than >= when shifting earlier observations.",explanation:"Equal-night entries never pass one another. A stable built-in sort by night also satisfies the filing rule.",makeData(e,a){const t=m(e,a,5,11),i=e.shuffle(Array.from({length:t},(r,s)=>"star-"+(s+1))).map(r=>[r,e.int(1,4)]);return{data:{orders:i},answer:i.map((r,s)=>[r[1],s,r[0]]).sort((r,s)=>r[0]-s[0]||r[1]-s[1]).map(r=>r[2])}},python:`ordered = []
for entry in data["orders"]:
    i = len(ordered)
    while i > 0 and ordered[i-1][1] > entry[1]: i -= 1
    ordered.insert(i, entry)
answer = [entry[0] for entry in ordered]`,javascript:`const ordered = [];
for (const entry of data.orders) {
  let i = ordered.length;
  while (i > 0 && ordered[i-1][1] > entry[1]) i--;
  ordered.splice(i, 0, entry);
}
const answer = ordered.map(entry => entry[0]);`}),v({id:"eclipse-table",title:"The Eclipse Table",concept:"Binary search",archetype:"puzzle",brief:"An eclipse may fall between recorded dates. Find its insertion point in the sorted almanac.",fields:"dates is sorted in nondecreasing order. Return the first index whose date is at least target, or the length if none qualifies.",focus:"Use a half-open search interval to locate a lower bound.",task:"Transmit the lower-bound index.",strategy:"Keep a range [lo, hi). Discard the half whose values cannot contain the first qualifying index.",outline:"While lo is less than hi, test the middle. Move lo past a value below target, otherwise move hi to the middle.",partial:"Start lo at zero and hi at the number of dates.",explanation:"When lo meets hi, all earlier positions are below the target. This also finds the first duplicate and handles both ends of the table.",makeData(e,a){const t=e.numbers(m(e,a,8,16),1,24).sort((r,s)=>r-s),n=e.pick([t[0]-1,t.at(-1)+1,e.pick(t),e.int(1,24)]),i=t.findIndex(r=>r>=n);return{data:{dates:t,target:n},answer:i<0?t.length:i}},python:`dates = data["dates"]
lo, hi = 0, len(dates)
while lo < hi:
    mid = (lo + hi) // 2
    if dates[mid] < data["target"]: lo = mid + 1
    else: hi = mid
answer = lo`,javascript:`let lo = 0, hi = data.dates.length;
while (lo < hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (data.dates[mid] < data.target) lo = mid + 1;
  else hi = mid;
}
const answer = lo;`}),v({id:"comet-chant",title:"The Comet Chant",concept:"Recursive trees",archetype:"puzzle",brief:"Every branch of the comet choir folds into smaller harmonies. Recover the total energy in its leaves.",fields:"choir is a nested tree. An integer is a leaf with that energy. A list contains the child branches.",focus:"Separate a recursive base case from recursive calls on children.",task:"Transmit the sum of every leaf’s energy.",strategy:"Return an integer leaf immediately. For a list, sum the answers of its children.",outline:"Define energy(node); add the result of energy(child) for each branch, then call it on choir.",partial:"Python can test isinstance(node, list). JavaScript can test Array.isArray(node).",explanation:"Each recursive step moves one level closer to a leaf. At a leaf the computation stops, so each integer contributes once.",makeData(e){const a=pe(e,3),t=a.flat(1/0);return{data:{choir:a},answer:t.reduce((n,i)=>n+i,0)}},python:`def energy(node):
    if not isinstance(node, list): return node
    total = 0
    for child in node: total += energy(child)
    return total
answer = energy(data["choir"])`,javascript:`function energy(node) {
  if (!Array.isArray(node)) return node;
  let total = 0;
  for (const child of node) total += energy(child);
  return total;
}
const answer = energy(data.choir);`}),v({id:"orbital-dial",title:"The Orbital Dial",concept:"Finite-state machines",archetype:"puzzle",dispatch:!0,brief:"Four observatories share a mechanical selector. Decode its order-sensitive signal sequence and light the final station.",fields:'start is a station from 0 to 3. For each pulse in order, "+" advances one modulo four, "-" reverses one, and "*" doubles the current station modulo four.',focus:"Model a state transition for each input symbol.",task:"Transmit the final station number.",strategy:"Keep one mutable station variable and apply exactly one transition per pulse.",outline:"Initialize from start, update for every pulse, then deliver the final state.",partial:"For a reverse step, (state + 3) % 4 wraps zero around to three in both languages.",explanation:"The current state affects what doubling does. Reordering the pulses changes the final state, so they must be processed in sequence.",makeData(e,a){const t=e.int(0,3),n=Array.from({length:m(e,a,5,11)},()=>e.pick(["+","-","*"])),i={"+":[1,2,3,0],"-":[3,0,1,2],"*":[0,2,0,2]};return{data:{start:t,pulses:n},answer:n.reduce((r,s)=>i[s][r],t),postCount:4}},python:`answer = data["start"]
for pulse in data["pulses"]:
    if pulse == "+": answer = (answer + 1) % 4
    elif pulse == "-": answer = (answer + 3) % 4
    else: answer = (2 * answer) % 4`,javascript:`let answer = data.start;
for (const pulse of data.pulses) {
  if (pulse === "+") answer = (answer + 1) % 4;
  else if (pulse === "-") answer = (answer + 3) % 4;
  else answer = (2 * answer) % 4;
}`}),{id:"skybridge",title:"The Unfolding Skybridge",concept:"Shortest grid paths",archetype:"navigation",adaptive:!0,variants:14,brief:"The skybridge folds into a new maze after each crossing. Read the actual map and reach the exit in the minimum number of one-tile steps. In hero.getMap(), # and ~ block movement.",objectives:["Reach the exit by a shortest orthogonal route within the movement budget."],learningObjective:"Use breadth-first search to build a shortest path on an unweighted grid.",allowedMethods:["getData","getMap",...z],starter:w(`data = hero.getData()
tiles = hero.getMap()
# Start a queue at data["start"].`,`const data = hero.getData();
const tiles = hero.getMap();
// Start a queue at data.start.`),solutions:f(Ce,qe,!1),hints:y("Search the map before moving the hero. Each step has the same cost.","A queue explores possible routes one step farther at a time. Mark cells when they first enter it.","Read hero.getMap() and hero.getData(). Walk using the four directional methods after finding the route.","Queue start with an empty route. For each reachable neighbor, record the old route plus the new direction. Stop at the exit and play that route.","Keep visited coordinates in a set so a loop in the bridge network cannot expand forever.","Breadth-first search first reaches each cell by a minimum-step route. The exact budget allows that route and rules out extra wandering."),world(e,a){const t=C(e,a);return t.data.start=E(t.start),{...t,goals:[b],budget:P(t.map,t.start,t.exit).length-1}}},v({id:"observing-windows",title:"The Observing Windows",concept:"Greedy interval scheduling",archetype:"optimization",brief:"One skyglass can observe only one transit at a time. Fit the maximum number of complete transits into the night.",fields:"windows contains [start, end] intervals. A transit can start exactly when another ends.",focus:"Choose available intervals by earliest finishing time.",task:"Transmit the maximum number of compatible observations.",strategy:"An early finish leaves the largest remaining portion of the night.",outline:"Sort by end, then take each window whose start is at least the last selected end.",partial:"Keep the end of the last observation and a count of observations accepted.",explanation:"Replacing any first interval in a schedule with the earliest-finishing candidate cannot make later intervals unavailable. Repeating this choice builds a maximum-size schedule.",makeData(e,a){const t=m(e,a,5,9),n=Array.from({length:t},()=>{const r=e.int(0,14);return[r,r+e.int(1,7)]});let i=0;for(let r=1;r<2**t;r++){const s=n.filter((o,h)=>r&1<<h).sort((o,h)=>o[0]-h[0]);s.every((o,h)=>!h||s[h-1][1]<=o[0])&&(i=Math.max(i,s.length))}return{data:{windows:n},answer:i}},python:`windows = sorted(data["windows"], key=lambda w: w[1])
end = -1
answer = 0
for start, finish in windows:
    if start >= end:
        answer += 1
        end = finish`,javascript:`const windows = data.windows.slice().sort((a,b) => a[1]-b[1]);
let end = -1, answer = 0;
for (const [start, finish] of windows) {
  if (start >= end) { answer++; end = finish; }
}`}),v({id:"twin-catalogues",title:"The Twin Catalogues",concept:"Sets and membership",archetype:"puzzle",brief:"The western and eastern observatories independently spotted a comet shower. Send each comet seen by both, in western sighting order, once.",fields:"west and east contain comet names. Repeated sightings use the same name.",focus:"Use membership sets while preserving the order of a separate sequence.",task:"Transmit the list of shared names without duplicates.",strategy:"Use one set for names observed in the east and a second set for names already transmitted.",outline:"Traverse west. Append a name only if east contains it and the output has not already seen it.",partial:'Construct east = set(data["east"]) in Python, or new Set(data.east) in JavaScript.',explanation:"An eastern membership set makes each lookup direct. Walking the western list preserves its ordering, and the sent set removes duplicates.",makeData(e,a){const t=["ember","veil","rush","amber","fin","spire","weft","tide"],n=Array.from({length:m(e,a,5,13)},()=>e.pick(t)),i=Array.from({length:e.int(4,10)},()=>e.pick(t));return{data:{west:n,east:i},answer:n.filter((r,s)=>i.includes(r)&&n.indexOf(r)===s)}},python:`east = set(data["east"])
sent = set()
answer = []
for name in data["west"]:
    if name in east and name not in sent:
        answer.append(name)
        sent.add(name)`,javascript:`const east = new Set(data.east), sent = new Set(), answer = [];
for (const name of data.west) {
  if (east.has(name) && !sent.has(name)) { answer.push(name); sent.add(name); }
}`}),v({id:"folded-orbits",title:"The Folded Orbits",concept:"Recursive choice trees",archetype:"optimization",review:!0,brief:"The last telescope opens when a selection of counterweights balances its target. Count all balanced selections.",fields:"weights lists individual positive counterweights. Each index can be used once. target is the required total. Equal weights at distinct indices are different choices.",focus:"Express a subset problem as take-or-skip recursion.",task:"Transmit the number of distinct balanced selections.",strategy:"At each position, split into two branches: skip the weight or use it once.",outline:"If the remaining target is zero, count one success. If no weights remain or the target is negative, count zero. Otherwise add both recursive branches.",partial:"Both recursive calls must advance the index. Only the take branch subtracts the weight.",explanation:"A root-to-leaf path specifies one unique set of positions. The two branches enumerate disjoint selections, so adding their counts is valid.",makeData(e,a){const t=e.numbers(m(e,a,6,10),1,8),n=e.int(4,15),i=[0];for(const r of t)i.push(...i.map(s=>s+r));return{data:{weights:t,target:n},answer:i.filter(r=>r===n).length}},python:`weights = data["weights"]
def ways(i, left):
    if left == 0: return 1
    if left < 0 or i == len(weights): return 0
    return ways(i + 1, left) + ways(i + 1, left - weights[i])
answer = ways(0, data["target"])`,javascript:`function ways(i, left) {
  if (left === 0) return 1;
  if (left < 0 || i === data.weights.length) return 0;
  return ways(i+1, left) + ways(i+1, left-data.weights[i]);
}
const answer = ways(0, data.target);`})],$=[[1,0],[0,1],[-1,0],[0,-1]],Ke=(e,a)=>Math.abs(e.x-a.x)+Math.abs(e.y-a.y),ie=(e,a)=>e+","+a,Je=(e,a)=>e.x===a.x&&e.y===a.y;function He(e){const a=Array.isArray(e)?e[0]:e?.x,t=Array.isArray(e)?e[1]:e?.y;return Number.isSafeInteger(a)&&Number.isSafeInteger(t)?{x:a,y:t}:null}function Qe(e,a,t){if(a(e))return[];const n=[{x:e.x,y:e.y,parent:-1}],i=new Set([ie(e.x,e.y)]);for(let r=0;r<n.length;r++){const s=n[r];for(const[o,h]of $){const l=s.x+o,c=s.y+h,d=ie(l,c);if(i.has(d)||!t(l,c))continue;i.add(d);const u={x:l,y:c,parent:r};if(n.push(u),a(u)){const p=[];let g=u;for(;g.parent!==-1;)p.push({x:g.x,y:g.y}),g=n[g.parent];return p.reverse()}}}return null}function Ze(e,a){let{x:t,y:n}=e;const i=Math.abs(a.x-t),r=-Math.abs(a.y-n),s=t<a.x?1:-1,o=n<a.y?1:-1;let h=i+r;const l=[];for(;t!==a.x||n!==a.y;){const c=2*h;c>=r&&(h+=r,t+=s),c<=i&&(h+=i,n+=o),l.push({x:t,y:n})}return l}function $e(e){let a=2166136261;for(const t of String(e))a=Math.imul(a^t.charCodeAt(0),16777619);return a=a>>>0||1,()=>(a^=a<<13,a^=a>>>17,a^=a<<5,(a>>>0)/4294967296)}function U(e){const a=e.length,t=Array.from({length:a},(n,i)=>Array.from({length:a},(r,s)=>i===s?0:1/0));e.forEach((n,i)=>n.forEach(r=>{const[s,o]=Array.isArray(r)?r:[r,1];t[i][s]=Math.min(o,t[i][s])}));for(let n=0;n<a;n++)for(let i=0;i<a;i++)for(let r=0;r<a;r++)t[i][r]=Math.min(t[i][r],t[i][n]+t[n][r]);return t}function Ie(e,a,t){const n=(h,l)=>h+","+l,i=(h,l)=>Math.abs(h-t[0])+Math.abs(l-t[1]),r=new Map([[n(...a),0]]),s=[{x:a[0],y:a[1],g:0,h:i(...a)}];let o=0;for(;s.length;){s.sort((l,c)=>l.g+l.h-(c.g+c.h)||l.h-c.h||l.y-c.y||l.x-c.x);const h=s.shift();if(h.g===r.get(n(h.x,h.y))){if(o++,h.x===t[0]&&h.y===t[1])return[h.g,o];for(const[l,c]of[[1,0],[0,1],[-1,0],[0,-1]]){const d=h.x+l,u=h.y+c,p=h.g+1,g=n(d,u);e[u]?.[d]&&!"#~".includes(e[u][d])&&p<(r.get(g)??1/0)&&(r.set(g,p),s.push({x:d,y:u,g:p,h:i(d,u)}))}}}throw new Error("No path in A* audit")}const ze=[v({id:"bellnet",title:"The Bellnet",concept:"Breadth-first graph traversal",archetype:"navigation",brief:"A broken line of signal towers must pass one message using the fewest relays. The survey lists the network by integer tower ids.",fields:"links[i] holds the direct neighbors of tower i. Return the number of edges in a shortest route from start to finish.",focus:"Compute unweighted graph distance using a queue.",task:"Transmit the minimum number of signal hops.",strategy:"Record a distance when you first visit a neighbor. A queue processes all towers at distance k before those at distance k + 1.",outline:"Start with distance zero. Expand neighbors, recording their distance once, then read the distance of finish.",partial:"A distance array initialized to -1 can double as the visited set.",explanation:"The first recorded distance is minimal because a shorter route would have placed the tower in an earlier queue layer.",makeData(e,a){const t=B(e,a),n=e.int(0,t.length-1),i=(n+e.int(1,t.length-1))%t.length;return{data:{links:t,start:n,finish:i},answer:U(t)[n][i]}},python:`links = data["links"]
queue = [data["start"]]
dist = [-1] * len(links)
dist[queue[0]] = 0
head = 0
while head < len(queue):
    u = queue[head]
    head += 1
    for v in links[u]:
        if dist[v] == -1:
            dist[v] = dist[u] + 1
            queue.append(v)
answer = dist[data["finish"]]`,javascript:`const links = data.links, queue = [data.start], dist = Array(links.length).fill(-1);
dist[data.start] = 0;
for (let head = 0; head < queue.length; head++) {
  const u = queue[head];
  for (const v of links[u]) if (dist[v] < 0) { dist[v] = dist[u]+1; queue.push(v); }
}
const answer = dist[data.finish];`}),v({id:"silent-district",title:"The Silent District",concept:"Depth-first search",archetype:"defense",brief:"A gate failure sealed part of the underground district. Count how many towers can still hear the starting bell.",fields:"links is an adjacency list, sealed lists inaccessible tower ids, and start is an open tower. Count start as reachable.",focus:"Use a stack and visited set to explore the open connected component.",task:"Transmit the number of reachable open towers.",strategy:"Treat each sealed tower as a wall. Mark a tower before expanding its neighbors.",outline:"Push the start. Repeatedly pop a tower, skip sealed or visited towers, and push the others’ neighbors.",partial:"The answer is the size of the visited set after no unexplored tower remains.",explanation:"Depth-first search follows one branch at a time. The visited set prevents cycles from expanding indefinitely and counts each reachable open tower once.",makeData(e,a){const t=B(e,a),n=e.shuffle(t.map((o,h)=>h)),i=n[0],r=n.slice(1,e.int(2,Math.max(2,Math.floor(n.length/2)))),s=t.map((o,h)=>r.includes(h)?[]:o.filter(l=>!r.includes(l)));return{data:{links:t,start:i,sealed:r},answer:U(s)[i].filter(Number.isFinite).length}},python:`blocked = set(data["sealed"])
seen = set()
stack = [data["start"]]
while stack:
    u = stack.pop()
    if u in seen or u in blocked: continue
    seen.add(u)
    stack.extend(data["links"][u])
answer = len(seen)`,javascript:`const blocked = new Set(data.sealed), seen = new Set(), stack = [data.start];
while (stack.length) {
  const u = stack.pop();
  if (seen.has(u) || blocked.has(u)) continue;
  seen.add(u); stack.push(...data.links[u]);
}
const answer = seen.size;`}),v({id:"toll-of-ages",title:"The Toll of Ages",concept:"Dynamic programming",archetype:"optimization",brief:"A courier can cross one or two toll spans at a time. Find the cheapest journey to the final span.",fields:"tolls lists positive landing fees. Start on index zero and pay its fee. Each jump advances one or two indices. Finish on the last index and pay its fee.",focus:"Build the optimal cost for a prefix from smaller optimal costs.",task:"Transmit the minimum total toll.",strategy:"Every route to span i arrives from either i−1 or i−2. Compare the best costs already computed for those spans.",outline:"Initialize the first two costs. For every later span, add its toll to the cheaper of the previous two costs.",partial:"best[0] is tolls[0] and best[1] is tolls[0] + tolls[1].",explanation:"The two predecessor sets cover every legal last jump. Taking their minimum yields an optimal prefix, so the final table entry answers the journey.",makeData(e,a){const t=e.numbers(m(e,a,6,13),1,14);function n(i){return i===t.length-1?t[i]:t[i]+Math.min(n(i+1),i+2<t.length?n(i+2):1/0)}return{data:{tolls:t},answer:n(0)}},python:`tolls = data["tolls"]
best = [tolls[0], tolls[0] + tolls[1]]
for i in range(2, len(tolls)):
    best.append(tolls[i] + min(best[-1], best[-2]))
answer = best[-1]`,javascript:`const t = data.tolls, best = [t[0], t[0]+t[1]];
for (let i=2; i<t.length; i++) best.push(t[i] + Math.min(best[i-1], best[i-2]));
const answer = best[best.length-1];`}),{id:"mosaic-reserve",title:"The Mosaic Reserve",concept:"0–1 knapsack",archetype:"resource allocation",adaptive:!0,variants:14,brief:"Salvage the most valuable mosaic fragments the cart can carry. data.pieces lists records with mass, value, x and y. Each fragment can be taken once. data.capacity is the weight limit.",objectives:["Speak the highest attainable total value.","Load fragments attaining that value without exceeding capacity.","Deliver them to the exit."],learningObjective:"Recover an optimal 0–1 knapsack selection and execute it in the world.",allowedMethods:[...T,"say"],starter:w(`data = hero.getData()
pieces = data["pieces"]
# Store both the best value and a selection for each capacity.`,`const data = hero.getData();
const pieces = data.pieces;
// Store both the best value and a selection for each capacity.`),hints:y("Choosing the highest value first can leave unusable space in the cart.","Track a best selection for each capacity and consider each fragment once.","hero.getData() provides pieces and capacity. hero.say(value) confirms the optimum and hero.moveXY(x,y) collects a chosen piece.","For each piece, scan capacities downward and improve the value and selected indices. Speak the best value, collect the chosen pieces, then exit.","Scanning capacities from high to low prevents the current fragment from appearing twice in the same selection.","A capacity entry compares skipping the new item against adding it to the previous best at capacity minus its mass. Keeping a fresh copy of the winning index list reconstructs an actual optimal delivery."),solutions:f(`data = hero.getData()
cap = data["capacity"]
pieces = data["pieces"]
best = [(0, []) for c in range(cap + 1)]
for i in range(len(pieces)):
    p = pieces[i]
    for c in range(cap, p["mass"] - 1, -1):
        value, chosen = best[c - p["mass"]]
        if value + p["value"] > best[c][0]:
            best[c] = (value + p["value"], chosen + [i])
hero.say(best[cap][0])
for i in best[cap][1]:
    hero.moveXY(pieces[i]["x"], pieces[i]["y"])`,`const data = hero.getData(), cap = data.capacity, pieces = data.pieces;
const best = Array.from({length:cap+1}, () => [0, []]);
for (let i=0; i<pieces.length; i++) {
  const p = pieces[i];
  for (let c=cap; c>=p.mass; c--) {
    const [value, chosen] = best[c-p.mass];
    if (value+p.value > best[c][0]) best[c] = [value+p.value, chosen.concat(i)];
  }
}
hero.say(best[cap][0]);
for (const i of best[cap][1]) hero.moveXY(pieces[i].x, pieces[i].y);`),world(e,a){const t=m(e,a,5,9),n=2*t+3,i=Array.from({length:n},(l,c)=>c>0&&c<n-1?".":"#"),r=Array.from({length:5},()=>Array(n).fill("#"));r[2]=i,r[2][n-2]="E";const s={map:[],start:[1,2],exit:[n-2,2],entities:[],data:{exit:{x:n-2,y:2},pieces:[]}};let o=[[0,0]];for(let l=0;l<t;l++){const c=2*l+2,d=e.pick([1,3]),u=e.int(1,7),p=e.int(2,15);r[d][c]=".";const g={x:c,y:d,mass:u,value:p};s.data.pieces.push(g),S(s,"shard",[c,d],"mosaic-"+l,{weight:u,value:p}),o=o.concat(o.map(([x,D])=>[x+u,D+p]))}s.map=r.map(l=>l.join("")),s.capacity=e.int(7,16),s.data.capacity=s.capacity;const h=Math.max(...o.filter(([l])=>l<=s.capacity).map(([,l])=>l));return{...s,goals:[R(h),{type:"cargo",count:h},b],budget:150}}},v({id:"toll-network",title:"Southbound Dispatch",concept:"Weighted shortest paths",archetype:"optimization",brief:"A direct road may cost more than several short roads. Find the cheapest toll from the depot to its destination.",fields:"roads[u] lists [neighbor, positiveToll] pairs. start and finish are depot ids.",focus:"Use Dijkstra’s settled distances on a positive-weight graph.",task:"Transmit the minimum possible toll.",strategy:"Settle the unsettled depot with the smallest known total, then try improving the totals of its neighbors.",outline:"Start with distance zero. Select the smallest unsettled distance, relax outgoing roads, and stop when finish is settled.",partial:"Relaxing a road compares distance[u] + toll against the old distance[v].",explanation:"Positive tolls ensure that no later detour through a farther unsettled depot can improve the cheapest unsettled distance. Each settlement is therefore final.",makeData(e,a){const t=B(e,a),n=new Map,i=t.map((o,h)=>o.map(l=>{const c=[Math.min(h,l),Math.max(h,l)].join(",");return n.has(c)||n.set(c,e.int(1,14)),[l,n.get(c)]})),r=e.int(0,i.length-1),s=(r+e.int(1,i.length-1))%i.length;return{data:{roads:i,start:r,finish:s},answer:U(i)[r][s]}},python:`roads = data["roads"]
n = len(roads)
dist = [10**8] * n
dist[data["start"]] = 0
settled = set()
while data["finish"] not in settled:
    u = min((i for i in range(n) if i not in settled), key=lambda i: dist[i])
    settled.add(u)
    for v, toll in roads[u]:
        dist[v] = min(dist[v], dist[u] + toll)
answer = dist[data["finish"]]`,javascript:`const dist = Array(data.roads.length).fill(Infinity), settled = new Set();
dist[data.start] = 0;
while (!settled.has(data.finish)) {
  let u = -1;
  for (let i=0; i<dist.length; i++) if (!settled.has(i) && (u<0 || dist[i]<dist[u])) u=i;
  settled.add(u);
  for (const [v,toll] of data.roads[u]) dist[v] = Math.min(dist[v], dist[u]+toll);
}
const answer = dist[data.finish];`}),v({id:"lockworks",title:"The Lockworks",concept:"Topological processing",archetype:"puzzle",brief:"Every lock needs its listed predecessors open. Cyclic dependencies can leave part of the network permanently sealed.",fields:"requires[i] lists lock ids that must already be open before lock i can open. Count all locks that can eventually open.",focus:"Find the portion of a dependency graph that can be processed before cycles block progress.",task:"Transmit the number of openable locks.",strategy:"A lock is ready when its remaining prerequisite count reaches zero. Unlocking it can release other locks.",outline:"Queue locks with no prerequisites. Pop each ready lock, decrement its dependents, and count every lock that becomes ready.",partial:"Build an outgoing list from prerequisite to dependent when reading requires.",explanation:"A cycle always retains at least one unsatisfied prerequisite for its own locks. Other components can continue opening through the queue.",makeData(e,a){const t=m(e,a,6,12),n=e.shuffle(Array.from({length:t},(s,o)=>o)),i=Array.from({length:t},()=>[]);for(let s=1;s<t;s++)for(let o=0;o<s;o++)e.int(0,3)===0&&i[n[s]].push(n[o]);if(e.int(0,2)!==0){const s=n[1],o=n[e.int(2,t-1)];i[o].includes(s)||i[o].push(s),i[s].push(o)}const r=new Set;for(let s=0;s<t;s++)i.forEach((o,h)=>{o.every(l=>r.has(l))&&r.add(h)});return{data:{requires:i},answer:r.size}},python:`deps = data["requires"]
children = [[] for row in deps]
left = [len(row) for row in deps]
for i in range(len(deps)):
    for parent in deps[i]: children[parent].append(i)
queue = [i for i in range(len(deps)) if left[i] == 0]
answer = 0
while answer < len(queue):
    u = queue[answer]
    answer += 1
    for child in children[u]:
        left[child] -= 1
        if left[child] == 0: queue.append(child)`,javascript:`const deps = data.requires, children = deps.map(() => []), left = deps.map(row => row.length);
deps.forEach((row,i) => row.forEach(parent => children[parent].push(i)));
const queue = [];
left.forEach((n,i) => { if (!n) queue.push(i); });
let answer = 0;
while (answer < queue.length) {
  const u = queue[answer++];
  for (const child of children[u]) if (--left[child] === 0) queue.push(child);
}`}),{id:"river-lanterns",title:"The River of Lanterns",concept:"Grid dynamic programming",archetype:"navigation",adaptive:!0,variants:14,brief:"The river moves only east or south. Count all such routes through the actual grid from (1,1) to the marked exit. Count paths through floor and the exit, and avoid # walls and ~ water.",objectives:["Speak the number of valid east/south crossings.","Cross the grid and reach the exit."],learningObjective:"Count grid paths from the counts of their predecessor cells.",allowedMethods:[...T,"getMap","say"],starter:w(`tiles = hero.getMap()
# Seed the start with one possible route.`,`const tiles = hero.getMap();
// Seed the start with one possible route.`),hints:y("Every valid route into a cell ends with an east step or a south step.","The two predecessor cells are directly west and directly north. Blocked cells contribute zero.","hero.getMap() returns row strings. hero.say(count) submits the count and hero.moveXY() crosses to the exit.","Seed start with one, sweep rows from top to bottom, and set each open cell to north plus west.","Avoid overwriting the start’s initial count inside the sweep.","East and south steps order the cells into a graph with no cycles. The two possible last steps partition all routes into disjoint groups, so their counts add."),solutions:f(`tiles = hero.getMap()
counts = [[0 for _ in row] for row in tiles]
counts[1][1] = 1
for y in range(1, len(tiles)-1):
    for x in range(1, len(tiles[y])-1):
        if (x, y) == (1, 1) or tiles[y][x] in "#~": continue
        counts[y][x] = counts[y-1][x] + counts[y][x-1]
end = hero.getData()["exit"]
hero.say(counts[end["y"]][end["x"]])`,`const tiles = hero.getMap(), counts = tiles.map(row => Array(row.length).fill(0));
counts[1][1] = 1;
for (let y=1; y<tiles.length-1; y++) for (let x=1; x<tiles[y].length-1; x++) {
  if ((x===1 && y===1) || "#~".includes(tiles[y][x])) continue;
  counts[y][x] = counts[y-1][x] + counts[y][x-1];
}
const end = hero.getData().exit;
hero.say(counts[end.y][end.x]);`),world(e,a){const t=m(e,a,5,8),n=e.int(4,6),i=Array.from({length:n+2},(h,l)=>Array.from({length:t+2},(c,d)=>!d||!l||d>t||l>n?"#":e.int(0,3)===0?"~":"."));let r=1,s=1;i[s][r]=".";for(const h of e.shuffle([...Array(t-1).fill("E"),...Array(n-1).fill("S")]))h==="E"?r++:s++,i[s][r]=".";i[n][t]="E";function o(h,l){return i[l]?.[h]!=="E"&&i[l]?.[h]!=="."?0:h===t&&l===n?1:o(h+1,l)+o(h,l+1)}return{map:i.map(h=>h.join("")),start:[1,1],entities:[],data:{exit:{x:t,y:n}},goals:[R(o(1,1)),b],budget:90}}},{id:"last-road",title:"The Last Returning Road",concept:"A* and heuristics",archetype:"optimization",adaptive:!0,variants:14,review:!0,brief:"Audit A* on the actual maze using unit orthogonal steps and Manhattan distance. Favor the smallest (g+h, h, row, column) tuple. Count non-stale removals from the frontier including start and goal. Only queue a strict improvement to g. Transmit [shortest distance, expansions], then go home.",objectives:["Speak [distance, expansions] for the specified A* search.","Reach the final gate."],learningObjective:"Use an admissible heuristic and deterministic tie-breaking to measure search work.",allowedMethods:[...T,"say","getMap"],starter:w(`tiles = hero.getMap()
data = hero.getData()
# g is the distance traveled; h is Manhattan distance to the goal.`,`const tiles = hero.getMap(), data = hero.getData();
// g is the distance traveled; h is Manhattan distance to the goal.`),hints:y("Manhattan distance counts necessary horizontal and vertical moves while ignoring walls.","Remove the least (g+h, h, y, x) candidate each time. Ignore stale candidates with a superseded distance.","Read hero.getMap() to find walls and hero.getData() for start and exit. Submit the two counts together using hero.say().","Store the best known g per cell, pop the next candidate, count it, stop on goal, and insert only improved neighbors.","A neighbor reached with the same g is not an improvement. Include both the start and the goal in the expansion count.","The heuristic never overestimates an orthogonal path length. It guides the search toward the goal without sacrificing the shortest distance. Reproducible tie-breaking makes the measured work comparable across scripts."),solutions:f(`data = hero.getData()
tiles = hero.getMap()
s, e = data["start"], data["exit"]
def h(x,y): return abs(x-e["x"]) + abs(y-e["y"])
sx, sy = s["x"], s["y"]
pending = [(h(sx,sy), h(sx,sy), sy, sx, 0)]
best = {(sx,sy): 0}
expanded = 0
while pending:
    entry = min(pending)
    pending.remove(entry)
    f, heuristic, y, x, cost = entry
    if cost != best[(x,y)]: continue
    expanded += 1
    if x == e["x"] and y == e["y"]: break
    for dx,dy in [(1,0),(0,1),(-1,0),(0,-1)]:
        a, b = x+dx, y+dy
        if 0 <= b < len(tiles) and 0 <= a < len(tiles[b]) and tiles[b][a] not in "#~" and cost+1 < best.get((a,b), 10**8):
            best[(a,b)] = cost+1
            v = h(a,b)
            pending.append((cost+1+v, v, b, a, cost+1))
hero.say([cost, expanded])`,`const data = hero.getData(), tiles = hero.getMap(), s = data.start, e = data.exit;
const h = (x,y) => Math.abs(x-e.x)+Math.abs(y-e.y);
const pending = [[h(s.x,s.y), h(s.x,s.y), s.y, s.x, 0]], best = new Map([[s.x+","+s.y, 0]]);
let expanded = 0, cost = 0;
while (pending.length) {
  pending.sort((a,b) => a[0]-b[0] || a[1]-b[1] || a[2]-b[2] || a[3]-b[3]);
  const [f, heuristic, y, x, g] = pending.shift();
  if (g !== best.get(x+","+y)) continue;
  expanded++; cost = g;
  if (x===e.x && y===e.y) break;
  for (const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]) {
    const a=x+dx,b=y+dy,k=a+","+b;
    if (tiles[b] && tiles[b][a] && !"#~".includes(tiles[b][a]) && (!best.has(k) || g+1<best.get(k))) {
      best.set(k,g+1); pending.push([g+1+h(a,b),h(a,b),b,a,g+1]);
    }
  }
}
hero.say([cost, expanded]);`),world(e,a){const t=C(e,a);t.data.start=E(t.start);const n=Ie(t.map,t.start,t.exit);if(n[0]!==P(t.map,t.start,t.exit).length-1)throw new Error("Heuristic disagrees with grid BFS.");return{...t,goals:[R(n),b],budget:90}}},{id:"southbound-courier",title:"The Southbound Courier",concept:"Weighted route planning",archetype:"navigation",practiceAfter:"dominion-toll-network",adaptive:!0,variants:0,brief:"Carry the dispatch yourself. Each tile charges the toll listed in data.tolls[y][x] when you enter it. Walls have no toll entry. Plan a route from data.start to data.exit within data.tollBudget, then walk it one tile at a time with hero.moveXY(). Inspect any road tile to see its toll.",objectives:["Deliver the dispatch within the toll allowance."],learningObjective:"Reconstruct a minimum-cost path from predecessor links and follow it on the map.",allowedMethods:T,starter:w(`data = hero.getData()
tolls = data["tolls"]
# Record the previous tile whenever you find a cheaper route.`,`const data = hero.getData(), tolls = data.tolls;
// Record the previous tile whenever you find a cheaper route.`),hints:y("The shortest road by distance can be the most expensive.","Add the cost of entering the neighbor to the total for the current tile.","The toll grid uses row first, then column. Walls are None in Python and null in JavaScript.","Start with a toll of zero. Expand the cheapest pending tile and remember where each improved route came from.","Once you settle the exit, follow its predecessors back to the start. Reverse that list before walking it.","All entry tolls are positive, so settling the exit gives the cheapest route. Move to each adjacent tile in order so the replay follows your route."),solutions:f(`data = hero.getData()
tolls = data["tolls"]
start, exit_tile = data["start"], data["exit"]
source = (start["x"], start["y"])
target = (exit_tile["x"], exit_tile["y"])
pending = [(0, source[1], source[0])]
best, previous = {source: 0}, {}
while pending:
    entry = min(pending)
    pending.remove(entry)
    cost, y, x = entry
    if cost != best[(x, y)]: continue
    if (x, y) == target: break
    for dx, dy in [(1, 0), (0, 1), (-1, 0), (0, -1)]:
        a, b = x + dx, y + dy
        toll = tolls[b][a]
        if toll is not None and cost + toll < best.get((a, b), 10**8):
            best[(a, b)] = cost + toll
            previous[(a, b)] = (x, y)
            pending.append((cost + toll, b, a))
path = []
while target != source:
    path.append(target)
    target = previous[target]
for x, y in reversed(path):
    hero.moveXY(x, y)`,`const data = hero.getData(), tolls = data.tolls;
const { start, exit } = data;
const key = (x, y) => x + "," + y;
const source = key(start.x, start.y);
let target = key(exit.x, exit.y);
const pending = [[0, start.y, start.x]];
const best = new Map([[source, 0]]), previous = new Map();
while (pending.length) {
  pending.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]);
  const [cost, y, x] = pending.shift();
  const current = key(x, y);
  if (cost !== best.get(current)) continue;
  if (current === target) break;
  for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
    const a = x + dx, b = y + dy, next = key(a, b);
    const toll = tolls[b][a];
    if (toll !== null && cost + toll < (best.get(next) ?? Infinity)) {
      best.set(next, cost + toll);
      previous.set(next, { x: a, y: b, from: current });
      pending.push([cost + toll, b, a]);
    }
  }
}
const path = [];
while (target !== source) {
  const step = previous.get(target);
  path.push(step);
  target = step.from;
}
for (const { x, y } of path.reverse()) hero.moveXY(x, y);`,!1),world(e,a){const t=["#########","#.......#","#......E#","#.#####.#","#.......#","#########"],n=[1,2],i=[7,2],r=t.map((c,d)=>Array.from(c,(u,p)=>u==="#"?null:d===2?p===1||p===7?1:e.int(40,48):(a%2===0?d===1:d>2)?e.int(1,3):e.int(14,18))),s=r.flatMap((c,d)=>c.flatMap((u,p)=>u===null?[]:[{x:p,y:d}])),o=new Map(s.map(({x:c,y:d},u)=>[c+","+d,u])),h=s.map(({x:c,y:d})=>$.flatMap(([u,p])=>{const g=c+u,x=d+p,D=o.get(g+","+x);return D===void 0?[]:[[D,r[x][g]]]})),l=U(h)[o.get(n.join(","))][o.get(i.join(","))];return{map:t,start:n,entities:[],budget:30,data:{start:E(n),exit:E(i),tolls:r,tollBudget:l},goals:[{type:"toll",...E(i),limit:l}]}}}];function F(e,a){const t=2*a+3,n=Array.from({length:7},()=>Array(t).fill("~"));for(let s=0;s<t;s++)n[3][s]=".";const i=Array.from({length:a},(s,o)=>{const h=2*o+2,l=e.int(0,1)?1:-1;return n[3+l][h]=".",n[3+2*l][h]=".",{x:h,y:3+2*l}}),r={x:t-1,y:3};return n[r.y][r.x]="E",{map:n.map(s=>s.join("")),start:[0,3],entities:[],data:{berths:i,exit:r},budget:110}}const L=["getData","moveXY","say"],I={adaptive:!0,variants:0},re="Read the tender’s exit from hero.getData(), then use hero.moveXY(x, y).",se={python:'berths = hero.getData()["berths"]',javascript:"const berths = hero.getData().berths;"},Oe=[{...I,id:"wreck-lights",title:"The Wreck Lights",concept:"Filtering a live collection",archetype:"collection",brief:"An overnight swell scattered blue signal glass and brass tokens across the piers. The lighthouse keeper needs all the blue shards back at the tender.",objectives:["Recover every blue signal shard.","Return to the tender at the east end of the boardwalk."],learningObjective:"Filter visible items by type and visit the coordinates of each match.",allowedMethods:["findItems","moveXY","getData"],starter:w(`items = hero.findItems()
# Visit items whose type is "shard".`,`const items = hero.findItems();
// Visit items whose type is "shard".`),hints:y("The two kinds of salvage look different in the inspector.","Examine each visible object before deciding where to walk.","hero.findItems() gives each item a type, x and y. "+re,"For each item, walk to it when its type is shard. Then sail home.",'Inside your loop, compare item.type with "shard".',"Collecting the visible list before moving preserves the original search results. Each matching record supplies the coordinates for a pickup. The exit completes the delivery."),solutions:f(`for item in hero.findItems():
    if item.type == "shard":
        hero.moveXY(item.x, item.y)`,`for (const item of hero.findItems()) {
  if (item.type === "shard") hero.moveXY(item.x, item.y);
}`),world(e){const a=e.int(4,6),t=F(e,a),n=e.int(2,a-1),i=e.shuffle(Array.from({length:a},(r,s)=>s<n?"shard":"coin"));return t.entities=t.data.berths.map((r,s)=>({id:"salvage-"+s,type:i[s],...r})),{...t,goals:[M("shard",n),b]}}},{...I,id:"semaphore",title:"The Semaphore Wharf",concept:"Decoding runs",archetype:"puzzle",brief:"A fog bank has hidden the next harbor marker. Each pair in data.signals gives [direction, flashes]. A right flash moves the pointer one mast east and a left flash moves it west. The masts form a ring. Start at data.startIndex, transmit the final index, and use data.berths to find that mast’s coordinates.",dataGuide:{description:"The berths key contains a zero-indexed list of mast coordinates. Each entry has x and y fields.",example:se},learningObjective:"Accumulate signed runs and wrap an index around a circular list.",objectives:["Transmit the final mast index.","Light the indicated mast.","Return to the tender."],allowedMethods:L,starter:w(`chart = hero.getData()
index = chart["startIndex"]
# Read each run, then wrap around the mast ring.`,`const chart = hero.getData();
let index = chart.startIndex;
// Read each run, then wrap around the mast ring.`),hints:y("The pointer can return to the beginning of the ring.","Add right flashes and subtract left flashes. Keep the index between zero and the final mast.","Use hero.getData() for signals and berths, hero.say(index) for the report, and hero.moveXY() for the mast.","For each signal, update the index. Wrap it by the mast count. Report the result, visit that berth, then return.","In JavaScript, ((index % n) + n) % n also handles a negative index.","A run can cross mast zero more than once. Modular arithmetic keeps the pointer in range. After reporting the final index, visit its position in berths and head for the east exit."),solutions:f(`chart = hero.getData()
index = chart["startIndex"]
n = len(chart["berths"])
for direction, flashes in chart["signals"]:
    delta = flashes if direction == "right" else -flashes
    index = (index + delta) % n
hero.say(index)
mast = chart["berths"][index]
hero.moveXY(mast.x, mast.y)`,`const c = hero.getData(), n = c.berths.length;
let index = c.startIndex;
for (const [direction, flashes] of c.signals) {
  index += direction === "right" ? flashes : -flashes;
  index = ((index % n) + n) % n;
}
hero.say(index);
hero.moveXY(c.berths[index].x, c.berths[index].y);`),world(e){const a=e.int(4,6),t=F(e,a),n=e.int(0,a-1),i=Array.from({length:e.int(4,8)},()=>[e.int(0,1)?"right":"left",e.int(1,2*a)]),s=(i.reduce((o,[h,l])=>o+(h==="right"?l:-l),n)%a+a)%a;return Object.assign(t.data,{startIndex:n,signals:i}),t.entities=t.data.berths.map((o,h)=>({id:"mast-"+h,type:"beacon",...o})),{...t,goals:[R(s),{type:"activate",target:"mast-"+s},b]}}},{...I,id:"sounding-window",title:"A Window in the Tide",concept:"Sliding windows",archetype:"optimization",brief:"The mail boat needs three consecutive safe soundings. Read data.depths and data.draft. Transmit the earliest zero-based starting index whose three depths all meet or exceed the draft, then take the sailing order to the exit.",learningObjective:"Recognize the first complete window that satisfies a threshold.",objectives:["Speak the earliest three-sounding departure index.","Deliver the sailing order to the tender."],allowedMethods:L,starter:w(`chart = hero.getData()
# A single deep reading does not clear the boat for departure.`,`const chart = hero.getData();
// Check three soundings in a row.`),hints:y("A shallow sounding splits a run of safe readings.","Count consecutive safe readings, resetting the count whenever the depth is too small.","Read depths and draft using hero.getData(). Send the starting index with hero.say(). "+re,"Scan depths left to right. At the first safe run of length three, report the current index minus two.","If your third safe sounding is at index i, its window began at i - 2.","Stopping at the third safe sounding finds the earliest possible departure. Equality with the draft is safe. The harbor survey always includes at least one valid window."),solutions:f(`c = hero.getData()
run = 0
for i, depth in enumerate(c["depths"]):
    run = run + 1 if depth >= c["draft"] else 0
    if run == 3:
        hero.say(i - 2)
        break`,`const c = hero.getData();
let run = 0;
for (let i=0; i<c.depths.length; i++) {
  run = c.depths[i] >= c.draft ? run+1 : 0;
  if (run === 3) { hero.say(i-2); break; }
}`),world(e){const a=F(e,3),t=e.int(3,7),n=e.numbers(e.int(9,15),1,9),i=e.int(0,n.length-3);n.splice(i,3,...e.numbers(3,t,10));const r=n.findIndex((s,o)=>o+2<n.length&&n.slice(o,o+3).every(h=>h>=t));return Object.assign(a.data,{depths:n,draft:t}),{...a,goals:[R(r),b]}}},{...I,id:"ballast-pair",title:"The Ballast Pair",concept:"Pair selection and tie breaking",archetype:"resource allocation",brief:"Only two ballast stones fit in the rescue skiff. Pick two different entries from data.weights whose sum equals data.target. Of all valid pairs i < j, choose the smallest i, then the smallest j. Transmit [i, j], use the same indices in data.berths to find both stones, then bring them to the tender.",dataGuide:{description:"Each weight and its berth share the same index. A berth entry has x and y coordinates.",example:se},objectives:["Transmit the two selected berth indices in order.","Recover the first chosen ballast stone.","Recover the second chosen ballast stone.","Reach the rescue tender."],learningObjective:"Find a constrained pair with deterministic tie breaking and use its indices to select real targets.",allowedMethods:L,starter:w(`d = hero.getData()
weights = d["weights"]
# Examine distinct pairs in index order.`,`const d = hero.getData(), weights = d.weights;
// Examine distinct pairs in index order.`),hints:y("Two stones with equal weight may occupy different berths.","Try indices i from left to right and start j immediately after i.","Read weights, target and berths from hero.getData(). Send a two-element list or array with hero.say().","Find the first matching pair, report both indices, visit both berths and finish at the tender.","A helper function can return [i, j] immediately after seeing weights[i] + weights[j] equal target.","Iterating i before j in increasing order visits pairs in the required tie-break order. Starting j at i+1 uses distinct stones. Visit the coordinates indexed by each member of the answer."),solutions:f(`def pair(weights, target):
    for i in range(len(weights)):
        for j in range(i + 1, len(weights)):
            if weights[i] + weights[j] == target:
                return [i, j]
d = hero.getData()
chosen = pair(d["weights"], d["target"])
hero.say(chosen)
for i in chosen:
    berth = d["berths"][i]
    hero.moveXY(berth.x, berth.y)`,`function pair(weights,target) {
  for (let i=0; i<weights.length; i++) for (let j=i+1; j<weights.length; j++)
    if (weights[i]+weights[j] === target) return [i,j];
}
const d=hero.getData(), chosen=pair(d.weights,d.target);
hero.say(chosen);
for (const i of chosen) hero.moveXY(d.berths[i].x,d.berths[i].y);`),world(e){const a=e.int(4,7),t=F(e,a),n=e.numbers(a,1,9),i=e.shuffle(n.map((h,l)=>l)),r=n[i[0]]+n[i[1]],s=n.findIndex((h,l)=>n.slice(l+1).includes(r-h)),o=n.indexOf(r-n[s],s+1);return Object.assign(t.data,{weights:n,target:r}),t.entities=t.data.berths.map((h,l)=>({id:"ballast-"+l,type:"ore",...h})),{...t,goals:[R([s,o]),M("ballast-"+s),M("ballast-"+o),b]}}},{...I,id:"storm-chart",title:"The Last Pilot",concept:"Minimax dynamic programming",archetype:"optimization",brief:"The pilot’s chart lists columns of wave heights in data.waves, each with three lanes. Start in lane 1 of the first column and finish in lane 1 of the last. Each step advances one column and changes lane by at most one. Transmit the lowest possible maximum wave height on a route, then carry the chart to the tender.",objectives:["Transmit the smallest achievable peak wave height.","Deliver the completed storm chart."],learningObjective:"Propagate a minimax cost across a layered graph.",allowedMethods:L,starter:w(`chart = hero.getData()
waves = chart["waves"]
# Track the lowest peak that reaches each lane.`,`const chart = hero.getData(), waves = chart.waves;
// Track the lowest peak that reaches each lane.`),hints:y("A crossing is judged by its largest wave.","For a landing lane, examine all three possible predecessor lanes within one move.","Read data.waves using hero.getData(), report one number with hero.say(), then use hero.moveXY() to deliver it.","Initialize only middle lane 1. For each column, take the cheapest reachable predecessor peak and raise it to the wave height if necessary.","For lane j the new value is max(wave[j], min(allowed predecessor costs)). Build a fresh array for each column.","This minimax recurrence retains the best peak for every possible ending lane. Starting the outer lanes at infinity enforces the entry point. The middle cell of the last cost array gives the answer."),solutions:f(`waves = hero.getData()["waves"]
best = [float("inf"), waves[0][1], float("inf")]
for col in waves[1:]:
    best = [max(col[j], min(best[max(0, j-1):j+2])) for j in range(3)]
hero.say(best[1])`,`const waves = hero.getData().waves;
let best = [Infinity,waves[0][1],Infinity];
for (const col of waves.slice(1)) best = col.map((wave,j)=>Math.max(wave,Math.min(...best.slice(Math.max(0,j-1),j+2))));
hero.say(best[1]);`),world(e){const a=F(e,4),t=Array.from({length:e.int(5,8)},()=>e.numbers(3,1,12));function n(r){let s=new Set(t[0][1]<=r?[1]:[]);for(const o of t.slice(1))s=new Set(o.flatMap((h,l)=>h<=r&&[l-1,l,l+1].some(c=>s.has(c))?[l]:[]));return s.has(1)}a.data.waves=t;const i=Array.from({length:12},(r,s)=>s+1).find(n);return{...a,goals:[R(i),b]}}}];function Y(e,a,t,n,i,r){return i.map(([s,o,h],l)=>({...r,id:"practice-"+s,title:o,region:e,family:a,skill:t,practiceAfter:n,brief:h+" "+r.brief,adaptive:!0,variants:0,world:(c,d)=>r.world(c,l,(l+d)%3)}))}const ge=["#########","####.####","####.####","#.......#","####.####","####.####","####E####","#########"],J=[[1,3],[7,3],[4,1],[4,5]],Ne=Y("frontier","Selective harvest","Filtering and loops","frontier-seedcatchers",[["seed-sorting","Seed Sorting","The nursery needs a basket of high-grade seeds."],["light-load","The Light Load","Pack three seed pouches into a narrow pannier."],["changing-harvest","The Changing Harvest","The seed broker raised the minimum grade for this shipment."]],{archetype:"collection",concept:"Filter pickups by value and weight",learningObjective:"Read item properties and use a loop to collect a qualifying shipment.",brief:"Use the minimum value and maximum pouch weight in the mission data to choose pickups. Deliver the required cargo value to the exit.",objectives:["Load the required cargo value within capacity.","Deliver the cargo to the exit."],allowedMethods:[...T,"findItems"],starter:w(`data = hero.getData()
seeds = hero.findItems()
# Choose the pouches that qualify.`,`const data = hero.getData(), seeds = hero.findItems();
// Choose the pouches that qualify.`),hints:y("Each pouch has a value and a weight.","Fill the basket with valuable seed pouches before traveling to the exit.","Read seed.value and seed.weight from hero.findItems(). Read minValue and maxWeight from hero.getData().","Read the pouches, visit qualifying coordinates, then travel to the exit.","Check each pouch before calling hero.moveXY(seed.x, seed.y).","Small high-grade pouches fit together. A heavy low-grade pouch can consume the capacity needed for that shipment."),solutions:f(`data = hero.getData()
for seed in hero.findItems():
    if seed.value >= data["minValue"] and seed.weight <= data["maxWeight"]:
        hero.moveXY(seed.x, seed.y)`,`const data = hero.getData();
for (const seed of hero.findItems()) {
  if (seed.value >= data.minValue && seed.weight <= data.maxWeight) hero.moveXY(seed.x, seed.y);
}`),alternative:f(`data = hero.getData()
eligible = [seed for seed in hero.findItems() if seed.weight <= data["maxWeight"] and seed.value >= data["minValue"]]
while eligible:
    seed = eligible.pop()
    hero.moveXY(seed.x, seed.y)`,`const data = hero.getData();
const eligible = hero.findItems().filter(seed => seed.weight <= data.maxWeight && seed.value >= data.minValue);
while (eligible.length) {
  const seed = eligible.pop();
  hero.moveXY(seed.x, seed.y);
}`),world(e,a,t){const n=a===1?3:2,i=[4,3,6][a],r=a===2?2:1,s=n*r,o=Array.from({length:n},(c,d)=>(t+d)%J.length),h=J.map(([c,d],u)=>{const p=o.includes(u);return{id:"pouch-"+u,type:"shard",name:p?"Grade "+i+" seed pouch":"Packing ballast",x:c,y:d,weight:p?r:s,value:p?i:e.int(0,1)}}),l=n*i;return{map:ge,start:[4,3],entities:h,budget:31,capacity:s,data:{minValue:i,maxWeight:r,capacity:s,value:l,exit:{x:4,y:6}},goals:[{type:"cargo",count:l},b],objectives:["Load cargo worth "+l+" with capacity "+s+".","Deliver the cargo to the exit."]}}}),oe=["west","east","north"],Ue=Y("frontier","Flood signals","Conditional logic","frontier-weather-vane",[["river-watches","River Watches","During a flood, the river watch overrides the wind report."],["gale-watch","Gale Watch","At the exposed lookout, gale warnings take priority."],["night-warning","Night Warning","At night, check the fog warning before the daylight flags."]],{archetype:"puzzle",concept:"Choose a beacon from ordered conditions",learningObjective:"Read ordered conditions and act on the first active warning.",brief:"Read the warnings in priority order and light the first active warning’s beacon. Head for the exit in the south. The watch ends in 10 ticks.",objectives:["Light the correct beacon.","Reach the exit before the watch ends."],allowedMethods:["getData",...z],starter:w(`data = hero.getData()
# Read the first active warning in data["warnings"].`,`const data = hero.getData();
// Read the first active warning in data.warnings.`),hints:y("Several warnings can be true at the same time.","Use the order supplied in the warning list.","Each warning has active and direction fields. Use the one-tile movement methods.","Find the first active warning, walk to that beacon, return to the junction and leave to the south.","Move west or east three tiles. The north beacon is two tiles from the junction.","Going directly to the selected beacon and back leaves enough time to travel south three tiles."),solutions:f(`data = hero.getData()
for warning in data["warnings"]:
    if warning["active"]:
        direction = warning["direction"]
        break
if direction == "west":
    for i in range(3): hero.moveLeft()
    for i in range(3): hero.moveRight()
elif direction == "east":
    for i in range(3): hero.moveRight()
    for i in range(3): hero.moveLeft()
else:
    for i in range(2): hero.moveUp()
    for i in range(2): hero.moveDown()
for i in range(3): hero.moveDown()`,`const data = hero.getData();
let direction;
for (const warning of data.warnings) {
  if (warning.active) { direction = warning.direction; break; }
}
if (direction === "west") {
  for (let i=0; i<3; i++) hero.moveLeft();
  for (let i=0; i<3; i++) hero.moveRight();
} else if (direction === "east") {
  for (let i=0; i<3; i++) hero.moveRight();
  for (let i=0; i<3; i++) hero.moveLeft();
} else {
  for (let i=0; i<2; i++) hero.moveUp();
  for (let i=0; i<2; i++) hero.moveDown();
}
for (let i=0; i<3; i++) hero.moveDown();`,!1),alternative:f(`warnings = hero.getData()["warnings"]
index = 0
while not warnings[index]["active"]:
    index += 1
direction = warnings[index]["direction"]
out, back, count = {
    "west": (hero.moveLeft, hero.moveRight, 3),
    "east": (hero.moveRight, hero.moveLeft, 3),
    "north": (hero.moveUp, hero.moveDown, 2)
}[direction]
for i in range(count): out()
for i in range(count): back()
for i in range(3): hero.moveDown()`,`const direction = hero.getData().warnings.find(warning => warning.active).direction;
const [out, back, count] = {
  west: [() => hero.moveLeft(), () => hero.moveRight(), 3],
  east: [() => hero.moveRight(), () => hero.moveLeft(), 3],
  north: [() => hero.moveUp(), () => hero.moveDown(), 2]
}[direction];
let remaining = count;
while (remaining-- > 0) out();
remaining = count;
while (remaining-- > 0) back();
for (let i=0; i<3; i++) hero.moveDown();`,!1),world(e,a,t){const n=["wind","flood","fog"],r=[[1,0,2],[0,2,1],[2,1,0]][a].map((o,h)=>({name:n[o],direction:oe[o],active:h>=t})),s=r[t].direction;return{map:ge,start:[4,3],budget:10,data:{warnings:r},goals:[{type:"activate",target:s},b],entities:J.slice(0,3).map(([o,h],l)=>({type:"beacon",id:oe[l],name:["West beacon","East beacon","North beacon"][l],x:o,y:h}))}}}),Le=Y("citadel","Convoy scheduling","Scheduling and records","citadel-silver-convoy",[["first-through","First Through the Lock","The bridge crews will close the road in eight ticks."],["staggered-gates","The Staggered Gates","One gate opens late and one courier has farther to travel."],["last-dispatch","The Last Dispatch Window","Send both couriers before the final watch closes."]],{archetype:"unit command",concept:"Schedule time-sensitive courier orders",learningObjective:"Read the route distances and give the first order to the courier with the least time to spare.",brief:"Each route record gives the courier ID, destination, travel distance and gate opening tick. An order costs a tick. Couriers keep their orders and move once per tick when their gate opens.",objectives:["Deliver the north courier to the north station.","Deliver the south courier to the south station."],allowedMethods:["getData","findFriends","command","wait"],starter:w(`routes = hero.getData()["routes"]
# Choose the courier that needs the first order.`,`const routes = hero.getData().routes;
// Choose the courier that needs the first order.`),hints:y("There is only enough time to order one courier on the first tick.","The longest route needs that first order.",'Look up courier IDs in hero.findFriends() and use hero.command(courier, "move", destination).',"Order the longest route, then the shorter route, then let the remaining ticks run.","A courier with an active order can start moving on the same tick its gate opens.","The court closes on the deadline. The short route has enough slack to wait for a later gate and order."),solutions:f(`data = hero.getData()
crew = {unit.id: unit for unit in hero.findFriends()}
for job in sorted(data["routes"], key=lambda job: -job["distance"]):
    hero.command(crew[job["id"]], "move", job["destination"])
hero.wait(data["deadline"])`,`const data = hero.getData();
const crew = new Map(hero.findFriends().map(unit => [unit.id, unit]));
for (const job of data.routes.slice().sort((a, b) => b.distance - a.distance)) {
  hero.command(crew.get(job.id), "move", job.destination);
}
hero.wait(data.deadline);`,!1),alternative:f(`data = hero.getData()
for opens in range(1, data["deadline"] + 1):
    for job in data["routes"]:
        if job["opensAt"] == opens:
            hero.command(job["id"], "move", job["destination"])
hero.wait(data["deadline"])`,`const data = hero.getData();
for (let opens=1; opens<=data.deadline; opens++) {
  for (const job of data.routes) if (job.opensAt === opens) hero.command(job.id, "move", job.destination);
}
hero.wait(data.deadline);`,!1),world(e,a,t){const n=8+a,i=n+1,r=2+(a+t)%3,s="#....D"+".".repeat(i-5)+"#",o="#".repeat(s.length),h="#.."+"#".repeat(s.length-3),l=[o,s,h,s,o],c=[1,3],d=t===1?1:0,u=c.map((p,g)=>({id:g?"south-courier":"north-courier",destination:{x:i,y:p},distance:g===d?n:n-3,opensAt:g===d?1:r,gate:{x:5,y:p}}));return{map:l,start:[2,2],budget:n,data:{deadline:n,routes:e.shuffle(u)},entities:u.map(({id:p,destination:g,distance:x})=>({id:p,type:"ally",name:p.startsWith("north")?"North courier":"South courier",x:i-x,y:g.y})),timedEvents:u.flatMap(p=>[{type:"open",tick:p.opensAt,doors:[p.gate]},{type:"message",tick:p.opensAt,message:(p.gate.y===1?"North":"South")+" gate opened."}]),goals:u.map(p=>({type:"escort",target:p.id,...p.destination}))}}}),Pe=`data = hero.getData()
tolls = data["tolls"]

def walk(start, end):
    source = (start["x"], start["y"])
    target = (end["x"], end["y"])
    pending = [(0, source[1], source[0])]
    best, parent = {source: 0}, {}
    while pending:
        item = min(pending)
        pending.remove(item)
        cost, y, x = item
        if cost != best[(x, y)]: continue
        if (x, y) == target: break
        for dx, dy in [(1,0), (0,1), (-1,0), (0,-1)]:
            a, b = x+dx, y+dy
            toll = tolls[b][a]
            if toll is not None and cost+toll < best.get((a,b), 10**8):
                best[(a,b)] = cost+toll
                parent[(a,b)] = (x,y)
                pending.append((cost+toll,b,a))
    path = []
    while target != source:
        path.append(target)
        target = parent[target]
    for x,y in reversed(path):
        hero.moveXY(x,y)

spot = data["start"]
for stop in data["stops"] + [data["exit"]]:
    walk(spot, stop)
    spot = stop`,Ye=`const data = hero.getData(), tolls = data.tolls;
const key = (x, y) => x + "," + y;
function walk(start, end) {
  const source = key(start.x, start.y);
  let target = key(end.x, end.y);
  const pending = [[0, start.y, start.x]];
  const best = new Map([[source, 0]]), parent = new Map();
  while (pending.length) {
    pending.sort((a,b) => a[0]-b[0] || a[1]-b[1] || a[2]-b[2]);
    const [cost,y,x] = pending.shift(), current = key(x,y);
    if (cost !== best.get(current)) continue;
    if (current === target) break;
    for (const [dx,dy] of [[1,0], [0,1], [-1,0], [0,-1]]) {
      const a = x+dx, b = y+dy, next = key(a,b), toll = tolls[b][a];
      if (toll !== null && cost+toll < (best.get(next) ?? Infinity)) {
        best.set(next,cost+toll);
        parent.set(next,{x:a,y:b,from:current});
        pending.push([cost+toll,b,a]);
      }
    }
  }
  const path = [];
  while (target !== source) {
    const step = parent.get(target);
    path.push(step);
    target = step.from;
  }
  for (const {x,y} of path.reverse()) hero.moveXY(x,y);
}
let spot = data.start;
for (const stop of [...data.stops,data.exit]) {
  walk(spot,stop);
  spot = stop;
}`,We=f(`data = hero.getData()
tolls = data["tolls"]
def walk(start, end):
    x, y = start["x"], start["y"]
    target = (end["x"], end["y"])
    cells = [(a,b) for b in range(len(tolls)) for a in range(len(tolls[b])) if tolls[b][a] is not None]
    cost = {target: 0}
    for i in range(len(cells)):
        for a,b in cells:
            for dx,dy in [(1,0), (0,1), (-1,0), (0,-1)]:
                neighbor = (a+dx,b+dy)
                if neighbor in cost:
                    candidate = tolls[b+dy][a+dx] + cost[neighbor]
                    if candidate < cost.get((a,b), 10**8): cost[(a,b)] = candidate
    while (x,y) != target:
        for dx,dy in [(1,0), (0,1), (-1,0), (0,-1)]:
            a,b = x+dx,y+dy
            if (a,b) in cost and tolls[b][a]+cost[(a,b)] == cost[(x,y)]:
                hero.moveXY(a,b)
                x,y = a,b
                break
spot = data["start"]
for stop in data["stops"] + [data["exit"]]:
    walk(spot,stop)
    spot = stop`,`const data = hero.getData(), tolls = data.tolls;
const directions = [[1,0], [0,1], [-1,0], [0,-1]];
function walk(start, end) {
  const cells = tolls.flatMap((row,y) => row.flatMap((toll,x) => toll === null ? [] : [{x,y}]));
  const cost = tolls.map(row => row.map(() => Infinity));
  cost[end.y][end.x] = 0;
  for (const _ of cells) for (const {x,y} of cells) for (const [dx,dy] of directions) {
    const a=x+dx,b=y+dy;
    if (tolls[b][a] !== null) cost[y][x] = Math.min(cost[y][x], tolls[b][a]+cost[b][a]);
  }
  let {x,y} = start;
  while (x !== end.x || y !== end.y) {
    for (const [dx,dy] of directions) {
      const a=x+dx,b=y+dy,toll=tolls[b][a];
      if (toll !== null && toll+cost[b][a] === cost[y][x]) {
        hero.moveXY(a,b);
        x=a;
        y=b;
        break;
      }
    }
  }
}
let spot = data.start;
for (const stop of [...data.stops,data.exit]) {
  walk(spot,stop);
  spot = stop;
}`,!1);function Xe(e,a,t){const n=e.map(r=>r.map(()=>1/0));n[a.y][a.x]=0;const i=[[0,a.x,a.y]];for(;i.length;){i.sort((h,l)=>h[0]-l[0]);const[r,s,o]=i.shift();if(r===n[o][s]){if(s===t.x&&o===t.y)return r;for(const[h,l]of $){const c=s+h,d=o+l,u=e[d]?.[c];u==null||r+u>=n[d][c]||(n[d][c]=r+u,i.push([r+u,c,d]))}}}return 1/0}const Be=Y("dominion","Route planning","Weighted pathfinding","dominion-southbound-courier",[["road-rates","The Changing Road Rates","The shortest road charges the highest toll."],["broken-causeway","The Broken Causeway","A collapsed causeway cuts off one of the original routes."],["relay-stop","The Sealed Relay","Stop at the relay beacon before completing the delivery."]],{archetype:"navigation",concept:"Plan and walk a minimum-toll route",learningObjective:"Compute a cheapest path through the active roads and visit any required stops.",brief:"Use data.tolls[y][x] for entry costs. Blocked tiles have no entry. Plan a path from start through each stop to the exit, then walk it with adjacent moves.",objectives:["Reach the destination within the toll allowance."],allowedMethods:T,starter:w(`data = hero.getData()
# Find the cheapest path through data["stops"], then to the exit.`,`const data = hero.getData();
// Find the cheapest path through data.stops, then to the exit.`),hints:y("Add the toll of entering a tile, including the exit.","Track the best cost to each tile and the previous tile on that route.","Use None in Python or null in JavaScript to identify blocked cells.","Find a path to the next stop and walk its tiles in order. Repeat from that stop.","Follow predecessor links backward from a destination and reverse the path before walking.","All tolls are positive. Settling the cheapest pending tile makes its cost final. The optimal route through a required stop combines the cheapest route into and out of it."),solutions:f(Pe,Ye,!1),alternative:We,world(e,a,t){const n=t!==1,s=["#########",a===1&&!n?"#...#...#":"#.......#","#......E#","#.#####.#",a===1&&n?"#...#...#":"#.......#","#########"],o={x:1,y:2},h={x:7,y:2},l=a===2?[{x:t===2?5:4,y:n?1:4}]:[],c=s.map((g,x)=>[...g].map((D,j)=>D==="#"?null:x===2?j===1||j===7?1:e.int(45,50):(n?x===1:x>=3)?e.int(1,3):e.int(15,19))),d=[o,...l,h],u=d.slice(1).reduce((g,x,D)=>g+Xe(c,d[D],x),0),p={type:"toll",...h,limit:u};return{map:s,start:[o.x,o.y],budget:38,data:{start:o,exit:h,stops:l,tolls:c,tollBudget:u},entities:l.map(g=>({...g,type:"beacon",id:"relay",name:"Relay beacon"})),goals:[...l.map(()=>({type:"activate",target:"relay"})),p],objectives:[...l.map(()=>"Visit and light the relay beacon."),"Reach the exit with at most "+u+" toll."]}}}),_e=[...Ne,...Ue,...Le,...Be],Ve={catacombs:Re,frontier:Se,desert:Me,citadel:Ee,celestial:Fe,dominion:ze,tidelight:Oe},Ge=["switches","timedEvents","entityTypes","inventory","capacity","towerCost","trapDamage","answerAttempts","parTicks","parLines"],N=new Map;for(const e of Q)for(const[a,t]of(Ve[e.id]??[]).entries()){const n=e.id+"-"+t.id;N.set(n,{...t,region:e.id,ordinal:a+1,key:n})}for(const e of _e){const a=e.region+"-"+e.id;N.set(a,{...e,key:a})}const he=[...N.values()].filter(e=>!e.practiceAfter).map(e=>e.key);function H(e,a=0,t=0){const{key:n,region:i,ordinal:r}=e,s=ce([n,a,t].join("/")),o=e.world(new de(s),a+t),h=n,l=a===0?h:h+"-field-"+String(a).padStart(2,"0"),c=he.indexOf(h),d=Q.find(A=>A.id===i),u=d.index,p=e.practiceAfter||(r===1&&d.branchAfter?d.branchAfter:he[c-1]),g=a?[h]:p?[p]:[],x=e.learningObjective,D=a?"generated":"authored",j=a>0||!!e.practiceAfter,k={};for(const A of Ge)o[A]!==void 0&&(k[A]=o[A]);return Te({schemaVersion:1,id:l,anchorId:h,region:i,ordinal:r,variant:a,seed:s,origin:D,trial:t,title:e.title,chapter:e.title,brief:e.brief,concept:e.concept,learningObjective:x,dataGuide:e.dataGuide,...e.firstRunTip?{firstRunTip:e.firstRunTip}:{},...e.family?{practice:{family:e.family,skill:e.skill}}:{},tags:[e.concept,e.archetype,...e.review?["spaced review"]:[]],archetype:e.archetype,kind:a?a%4===0?"review":"practice":j?"practice":e.review?"review":"story",difficulty:d.optional?r+1:u+1,prerequisites:g,map:o.map,start:o.start,entities:o.entities,...k,data:o.data,goals:o.goals,objectives:o.objectives??e.objectives,budget:o.budget,allowedMethods:e.allowedMethods,allowedAPI:e.allowedMethods,starter:e.starter,solutions:e.solutions,hints:e.hints,hiddenTests:e.adaptive?["transfer-a","transfer-b"]:[],rewards:{xp:j?30+5*u:75+10*u,gold:j?8:18+2*u,gems:!j&&r===8?2:0}})}const fe=Q.flatMap(e=>{const a=[...N.values()].filter(t=>t.region===e.id);return[...a.map(t=>H(t)),...a.flatMap(t=>Array.from({length:t.variants},(n,i)=>H(t,i+1)))]}),me=fe.filter(e=>e.origin==="authored"),et=me.filter(e=>e.kind!=="practice");me.filter(e=>e.practice);const le=new Map(fe.map(e=>[e.id,e]));function tt(e){const a=N.get(e.anchorId);if(!a?.adaptive)return[];const t=e.goals.filter(i=>i.type==="say").map(i=>JSON.stringify(i.value)),n=[];for(let i=1;n.length<2&&i<256;i++){const r=H(a,e.variant,i),s=r.goals.filter(o=>o.type==="say");!n.length&&t.some((o,h)=>o===JSON.stringify(s[h].value))||n.push(r)}if(n.length!==2)throw new Error("Unable to generate two transfer cases for "+e.id);return n}function at(e){const a=[...e].filter(t=>{const n=le.get(t);return n?.origin==="authored"&&n.kind!=="practice"});return[3,8,16].map(t=>le.get(a[a.length-t])).filter((t,n,i)=>t&&i.indexOf(t)===n)}export{$ as D,fe as L,Q as R,et as S,Je as a,Qe as b,at as c,Ke as d,tt as g,He as p,Ze as r,$e as s,ie as t};
