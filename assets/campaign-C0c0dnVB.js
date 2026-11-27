function ne(e){let a=2166136261;for(const t of String(e))a=Math.imul(a^t.charCodeAt(0),16777619);return a>>>0}class ie{constructor(a){this.state=a>>>0}next(){let a=this.state+=1831565813;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296}int(a,t){return a+Math.floor(this.next()*(t-a+1))}pick(a){return a[this.int(0,a.length-1)]}shuffle(a){const t=[...a];for(let n=t.length-1;n>0;n--){const i=this.int(0,n);[t[n],t[i]]=[t[i],t[n]]}return t}numbers(a,t,n){return Array.from({length:a},()=>this.int(t,n))}}const re=[[1,0],[0,1],[-1,0],[0,-1]],I=([e,a])=>({x:e,y:a}),X=(e,a)=>e+","+a;function ce(e,a,t){return Number.isInteger(a)&&Number.isInteger(t)&&t>=0&&t<e.length&&a>=0&&a<e[t].length&&!"#~".includes(e[t][a])}function N(e,a,t,n=new Set){const i=[a],r=new Map([[X(...a),null]]);for(let s=0;s<i.length;s++){const o=i[s];if(o[0]===t[0]&&o[1]===t[1]){const h=[];for(let l=o;l;l=r.get(X(...l)))h.push(l);return h.reverse()}for(const[h,l]of re){const c=o[0]+h,d=o[1]+l,u=X(c,d);ce(e,c,d)&&!r.has(u)&&!n.has(u)&&(r.set(u,o),i.push([c,d]))}}return[]}function de(e,a=0){const t=9+2*((a+e.int(0,1))%3),n=7+2*((a+e.int(0,1))%2),i=Array.from({length:n},()=>Array(t).fill("#")),r=[1,1],s=[r];for(i[1][1]=".";s.length;){const[d,u]=s[s.length-1],v=e.shuffle(re).find(([M,E])=>{const b=d+M*2,T=u+E*2;return b>0&&T>0&&b<t-1&&T<n-1&&i[T][b]==="#"});if(!v){s.pop();continue}const[k,D]=v;i[u+D][d+k]=".",i[u+2*D][d+2*k]=".",s.push([d+2*k,u+2*D])}const o=[];for(let d=1;d<n-1;d++)for(let u=1;u<t-1;u++)i[d][u]==="#"&&(i[d-1][u]==="."&&i[d+1][u]==="."||i[d][u-1]==="."&&i[d][u+1]===".")&&o.push([u,d]);for(const[d,u]of e.shuffle(o).slice(0,e.int(1,3)))i[u][d]=".";const h=[t-2,n-2];i[h[1]][h[0]]="E";const l=i.map(d=>d.join("")),c=[];for(let d=1;d<n-1;d++)for(let u=1;u<t-1;u++)i[d][u]==="."&&(u!==r[0]||d!==r[1])&&c.push([u,d]);return{map:l,start:r,exit:h,cells:e.shuffle(c)}}function ue(e){let a,t;const n=[],i={"*":"shard",k:"key",g:"enemy",a:"ally",b:"beacon",c:"coin"};return{map:e.map((s,o)=>[...s].map((h,l)=>{if(h==="@")return a=[l,o],".";if(h==="E"&&(t=[l,o]),i[h]){const c=i[h],d=n.filter(u=>u.type===c).length+1;return n.push({id:c+"-"+d,type:c,x:l,y:o}),"."}return h}).join("")),start:a,exit:t,entities:n,data:{exit:I(t)}}}function R(e,a){const{map:t,start:n,exit:i,cells:r}=de(e,a);return{map:t,start:n,exit:i,cells:r,entities:[],data:{exit:I(i)}}}function C(e){return I(e)}function A(e,a,t,n,i={}){const r={id:n,type:a,...I(t),...i};return e.entities.push(r),r}function p(e,a,t=4,n=9){return t+(a+e.int(0,n-t))%(n-t+1)}function L(e,a){const t=p(e,a,6,12),n=Array.from({length:t},()=>[]);function i(r,s){r!==s&&!n[r].includes(s)&&(n[r].push(s),n[s].push(r))}for(let r=1;r<t;r++)i(r,e.int(0,r-1));for(let r=0;r<t>>1;r++)i(e.int(0,t-1),e.int(0,t-1));return n.map(r=>r.sort((s,o)=>s-o))}function _(e,a){const t=11+2*(a%2),n=7+2*(a%2),i=Array.from({length:n},(l,c)=>Array.from({length:t},(d,u)=>!u||!c||u===t-1||c===n-1?"#":".")),r=[];for(let l=2;l<n-2;l+=2)for(let c=3;c<t-2;c+=3)r.push([c,l]);for(const[l,c]of e.shuffle(r).slice(0,e.int(1,r.length)))i[c][l]="~";const s=[1,Math.floor(n/2)],o=[t-2,Math.floor(n/2)];i[o[1]][o[0]]="E";const h=[];for(let l=1;l<n-1;l++)for(let c=1;c<t-1;c++)i[l][c]==="."&&(c!==s[0]||l!==s[1])&&h.push([c,l]);return{map:i.map(l=>l.join("")),start:s,exit:o,cells:e.shuffle(h),entities:[],data:{exit:I(o)}}}const pe=[{title:"High-water count",instruction:"Count readings greater than or equal to the threshold.",strategy:"Start a count at zero and add one whenever a reading meets the threshold.",oracle:(e,a)=>e.filter(t=>t>=a).length,python:`value = 0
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
for (const reading of readings) { value += sign*reading; sign = -sign; }`}],Z=e=>e.split(`
`).map(a=>"    "+a).join(`
`);function ge(e){if(!e.variant)return e;const a=pe[e.variant-1];if(!a)throw new Error("Unknown field order "+e.variant);const t=new ie(ne(e.seed+"/dispatch")),n=t.numbers(t.int(5,12),0,12),i=t.int(3,9),r={readings:n,threshold:i},s={dispatch:a.oracle(n,i)},o="Before the main mission, read dispatch.readings and dispatch.threshold in hero.getData(). "+a.instruction+' Send it with hero.say({"dispatch": value}).',h=`def transmit_dispatch():
`+Z(`field = hero.getData()["dispatch"]
readings = field["readings"]
limit = field["threshold"]
`+a.python+`
hero.say({"dispatch": value})`)+`
transmit_dispatch()

`,l=`function transmitDispatch() {
`+Z(`const field = hero.getData().dispatch;
const readings = field.readings, limit = field.threshold;
`+a.javascript+`
hero.say({dispatch:value});`)+`
}
transmitDispatch();

`,c=[...new Set([...e.allowedMethods,"say","getData"])];return{...e,title:e.chapter+" · "+a.title,fieldOrder:a.title,brief:e.brief+" "+o,learningObjective:e.learningObjective+" "+a.instruction,data:{...e.data,dispatch:r},goals:[{type:"say",value:s,label:"Transmit the "+a.title.toLowerCase()+" dispatch."},...e.goals],objectives:["Dispatch: "+a.instruction,...e.objectives],hints:e.hints.map((d,u)=>d+(u===1||u===5?" For the field dispatch, "+a.strategy[0].toLowerCase()+a.strategy.slice(1):u===2?' Read dispatch from hero.getData() and send an object with one key, "dispatch".':"")),starter:{python:"# Field dispatch: "+a.instruction+`
# Send {"dispatch": value} with hero.say().
`+e.starter.python,javascript:"// Field dispatch: "+a.instruction+`
// Send {dispatch: value} with hero.say().
`+e.starter.javascript},solutions:{python:h+e.solutions.python,javascript:l+e.solutions.javascript},budget:e.budget+1,allowedMethods:c,allowedAPI:c}}const H=[{id:"catacombs",name:"The Forgotten Catacombs",short:"Catacombs",subtitle:"The lamplighter’s route",description:"Relight the buried road with sequences, coordinates, variables and your first combat commands.",color:"#e7b96a"},{id:"frontier",name:"The Verdant Frontier",short:"Frontier",subtitle:"Letters from the fen",description:"Keep a moving expedition supplied with loops, conditions, Boolean logic and resource counters.",color:"#96bc86"},{id:"desert",name:"The Iron Desert",short:"Desert",subtitle:"The caravan ledger",description:"Use functions, ordered lists and iteration to guide caravans across the salt works.",color:"#df996b"},{id:"citadel",name:"The Frostbound Citadel",short:"Citadel",subtitle:"The icebound archive",description:"Coordinate crews and decode the citadel through nested loops, records and dictionaries.",color:"#85c9de"},{id:"celestial",name:"The Celestial Kingdom",short:"Kingdom",subtitle:"The observatory letters",description:"Restore the observatories with sorting, searching, recursion, pathfinding and state machines.",color:"#c0a6ed"},{id:"dominion",name:"The Algorithmic Dominion",short:"Dominion",subtitle:"The broken relay",description:"Rebuild a relay network with graph traversal, dynamic programming and optimization.",color:"#efb17a"},{id:"tidelight",name:"The Tidelight Isles",short:"Tidelight",subtitle:"The pilot’s charts",description:"An optional harbor expedition, from salvaging signal glass to computing the safest crossing. Opens after Seedcatchers in the Verdant Frontier.",color:"#77bbbd",optional:!0,branchAfter:"frontier-seedcatchers"}].map((e,a)=>({...e,index:a,number:a+1,title:e.name})),U=["moveRight","moveLeft","moveUp","moveDown"],x=["getData","moveXY"],fe=["getData","say","moveXY"],K=["attack","findNearestEnemy"],y={type:"exit"},S=(e="shard",a=1)=>({type:"collect",target:e,count:a}),V=e=>({type:"defeat",target:"enemy",count:e}),J=(e="beacon",a=1)=>({type:"activate",target:e,count:a}),j=e=>({type:"say",value:e}),me=`arch = hero.getData()["exit"]
hero.moveXY(arch["x"], arch["y"])`,we=`const arch = hero.getData().exit;
hero.moveXY(arch.x, arch.y);`;function f(e,a,t=!0){return{python:e.trim()+(t?`
`+me:""),javascript:a.trim()+(t?`
`+we:"")}}function m(e,a){return{python:e.trim()+`
`,javascript:a.trim()+`
`}}function w(e,a,t,n,i,r){return[e,a,t,n,i,r]}function g(e){const{task:a,fields:t,makeData:n,python:i,javascript:r,strategy:s,outline:o,partial:h,explanation:l,focus:c,dispatch:d=!1}=e,u="Transmit the answer with hero.say(), then reach the exit.",v=d?" Visit the matching zero-based seal in data.posts before leaving.":"";let k="hero.say(answer)",D="hero.say(answer);";return d&&(k+=`
post = data["posts"][answer]
hero.moveXY(post["x"], post["y"])`,D+=`
const post = data.posts[answer];
hero.moveXY(post.x, post.y);`),{...e,allowedMethods:fe,adaptive:!0,variants:e.variants??14,brief:e.brief+" "+t+v,learningObjective:c,objectives:[a,...d?["Visit the seal with the selected index in data.posts."]:[],"Reach the lit exit after transmitting the result."],hints:w(c,s,"hero.getData() returns this expedition’s record. "+u+v,o,h,l),starter:m("# "+t+`
data = hero.getData()
# `+a+`
# Transmit your answer and travel to data["exit"].`,"// "+t+`
const data = hero.getData();
// `+a+`
// Transmit your answer and travel to data.exit.`),solutions:f(`data = hero.getData()
`+i.trim()+`
`+k,`const data = hero.getData();
`+r.trim()+`
`+D),world(M,E){const b=R(M,E),{data:T,answer:Y,postCount:he}=n(M,E);return Object.assign(b.data,T),b.goals=[j(Y),y],d&&(b.data.posts=b.cells.slice(0,he).map(C),b.data.posts.forEach((Q,le)=>A(b,"beacon",[Q.x,Q.y],"seal-"+le)),b.goals.splice(1,0,J("seal-"+Y))),b.budget=d?160:85,b.answer=Y,b}}}function q(e,a,t){return{...ue(e),goals:a,budget:t}}const ye=[{id:"first-light",title:"First Light",concept:"Sequential commands",archetype:"navigation",adaptive:!1,variants:0,brief:"A shard still glows on the old lamplighter’s road. Cross the gallery, recover its light, and carry it to the arch.",objectives:["Collect the blue waystone shard.","Reach the lit arch three tiles east of your starting position."],learningObjective:"Write a sequence of actions in the order you want them to happen.",allowedMethods:["moveRight"],starter:m(`# Take your first step toward the shard.
hero.moveRight()`,`// Take your first step toward the shard.
hero.moveRight();`),solutions:f(`hero.moveRight()
hero.moveRight()
hero.moveRight()`,`hero.moveRight();
hero.moveRight();
hero.moveRight();`,!1),hints:w("Read the map from the hero to the lit arch. Each patch of floor is one tile.","The shard is already on your route. Walking over it picks it up.","hero.moveRight() moves one tile east. Parentheses tell the hero to act.","Count the tiles to the arch, then write one action for each tile.","Your starter already takes the first step. Put the same command on the next line.","Three rightward steps collect the shard on step two and reach the arch on step three. The program runs its lines from top to bottom."),world(){return q(["#########","##..#..##","#.......#","#.@.*E..#","##..#..##","###...###","#########"],[S(),y],9)}},{id:"crooked-stair",title:"The Crooked Stair",concept:"Changing direction",archetype:"navigation",adaptive:!1,variants:0,brief:"A fallen column split the cloister. Follow the only dry stair to the shrine on the far side.",objectives:["Recover the stairwell shard.","Trace the bent corridor to the exit."],learningObjective:"Sequence actions along two coordinate axes.",allowedMethods:U,starter:m(`# The first passage goes north.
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
hero.moveDown();`,!1),hints:w("The wall divides the start from the exit. Look for the bend above it.","Trace the route with your finger before typing.","moveUp(), moveRight() and moveDown() act on hero.","Walk up to the top corridor, cross the gap, and come back down.","Two hero.moveUp() calls take you into the dry passage.","The dry route has two northward steps, three eastward steps and two southward steps. Moving into a wall consumes a tick."),world(){return q(["########","##..*..#","##.##.##","##@##E##","########"],[S(),y],12)}},{id:"brass-key",title:"The Brass Key",concept:"State and side effects",archetype:"puzzle",adaptive:!1,variants:0,brief:"The key keeper hung a brass key in the alcove below the barred door. Carrying it changes where you can walk.",objectives:["Pick up the brass key in the lower alcove.","Cross the locked door and reach the arch."],learningObjective:"Use the result of an earlier action to make a later action possible.",allowedMethods:U,starter:m(`# Take the key before approaching the door.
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
hero.moveRight();`,!1),hints:w("A locked door needs the key before the hero can pass.","Return to the fork after touching the key.","Try hero.moveDown(), hero.moveUp() and hero.moveRight().","Visit the alcove, return north, walk east to the exit.","The first two commands should take you down and back up.","Picking up the key updates inventory. Four steps east from the fork cross the door and reach the arch."),world(){return q(["#########","###..####","##@.D.E##","##k######","#########"],[S("key"),y],12)}},{id:"borrowed-flame",title:"A Borrowed Flame",concept:"Variables and properties",archetype:"collection",adaptive:!0,variants:0,brief:"Water carries the last shard to a different shelf each time. Ask your hero where it came to rest, then travel to the exit in hero.getData().",objectives:["Recover the drifting shard using its coordinates.","Carry the shard to the exit."],learningObjective:"Store an item in a variable and read its x and y properties.",allowedMethods:[...x,"findNearestItem"],starter:m(`shard = hero.findNearestItem()
# Move to shard.x and shard.y.`,`const shard = hero.findNearestItem();
// Move to shard.x and shard.y.`),solutions:f(`shard = hero.findNearestItem()
hero.moveXY(shard.x, shard.y)`,`const shard = hero.findNearestItem();
hero.moveXY(shard.x, shard.y);`),hints:w("A variable keeps track of the item that a query found.","First locate the shard, then read its two coordinates.","hero.findNearestItem() returns an item with x and y. hero.moveXY(x, y) travels to those coordinates.","Find the item, travel to it, read the exit record, then travel there.","After finding shard, try hero.moveXY(shard.x, shard.y).","The shard variable holds the current position on every test map. The exit is the coordinate record named exit inside hero.getData()."),world(e,a){const t=R(e,a);return A(t,"shard",t.cells[0],"last-flame"),{...t,goals:[S(),y],budget:100}}},{id:"bell-keeper",title:"The Bell Keeper",concept:"Targets and combat",archetype:"combat",adaptive:!1,variants:0,brief:"A hollow sentinel blocks the bell rope. Hold its target record, strike twice, and cross the gallery.",objectives:["Defeat the hollow sentinel.","Reach the bell arch."],learningObjective:"Pass an enemy record as an argument to an action.",allowedMethods:[...x,...K],starter:m(`sentinel = hero.findNearestEnemy()
# Pass the sentinel to hero.attack().`,`const sentinel = hero.findNearestEnemy();
// Pass the sentinel to hero.attack().`),solutions:f(`sentinel = hero.findNearestEnemy()
hero.attack(sentinel)
hero.attack(sentinel)`,`const sentinel = hero.findNearestEnemy();
hero.attack(sentinel);
hero.attack(sentinel);`),hints:w("Your attack needs a target.","Remember the sentinel once and pass the same record to both strikes.","hero.findNearestEnemy() returns a target for hero.attack(target).","Find a sentinel, strike it twice, then walk to the exit.","Try hero.attack(sentinel) after storing the result of the search.","The hero approaches and strikes the target. Its five health points require two ordinary warrior attacks. Read the exit coordinates from the expedition data."),world(){const e=q(["#########","###...###","#@.g..E.#","###...###","#########"],[V(1),y],25);return e.entities[0].health=5,e}},{id:"counterweight",title:"The Counterweight",concept:"Coordinates and switches",archetype:"puzzle",adaptive:!1,variants:0,brief:"The low gallery houses a pressure plate at (2, 4). Open the gate before taking the shard to the eastern arch.",objectives:["Step onto the pressure plate at (2, 4).","Collect the gate shard.","Reach the eastern arch."],learningObjective:"Use ordered coordinate pairs to act on the environment.",allowedMethods:[...x],starter:m(`# x grows to the right and y grows downward.
hero.moveXY(2, 4)`,`// x grows to the right and y grows downward.
hero.moveXY(2, 4);`),solutions:f(`hero.moveXY(2, 4)
hero.moveXY(5, 2)`,`hero.moveXY(2, 4);
hero.moveXY(5, 2);`),hints:w("Use the plate to change the gate’s state.","The leading number in a coordinate is its column, starting from zero.","hero.moveXY(2, 4) walks to column 2, row 4.","Visit the plate, visit the shard, then reach the arch.","The shard sits just beyond the door, at column five on row two.","Travel to (2, 4), then (5, 2), then the exit from hero.getData(). Walking onto the switch opens the barrier."),world(){const e=q(["#########","##..#####","##@.D*.E#","##.######","##S######","#########"],[{type:"activate",target:"switch"},S(),y],25);return e.switches={"2,4":[[4,2]]},e}},{id:"echo-courier",title:"The Echo Courier",concept:"Strings and message passing",archetype:"puzzle",adaptive:!0,variants:0,brief:'The names of the old keepers rotate every watch. Read the current keeper in hero.getData()["keeper"], speak it, and carry the message to the exit.',objectives:["Say the current keeper’s exact name.","Reach the courier arch."],learningObjective:"Read a named string field and pass its value to a method.",allowedMethods:[...x,"say"],starter:m(`record = hero.getData()
# Read the keeper field.`,`const record = hero.getData();
// Read the keeper field.`),solutions:f(`record = hero.getData()
hero.say(record["keeper"])`,`const record = hero.getData();
hero.say(record.keeper);`),hints:w("Text can be stored in a record alongside numbers.","Each watch has its own keeper. Read the current name.","Use hero.getData() for the ledger and hero.say(message) to speak.","Read the record, look up keeper, speak the value, then walk to the exit.",'In Python, record["keeper"] reads the name. In JavaScript, record.keeper does the same.',"Passing the field’s value speaks the keeper’s name every watch. Quoting the word keeper would speak the field name itself."),world(e,a){const t=R(e,a);return t.data.keeper=e.pick(["Orin","Iona","Petra","Sela","Lyra","Venn","Ava"]),{...t,goals:[j(t.data.keeper),y],answer:t.data.keeper,budget:70}}},g({id:"candle-ledger",title:"The Candle Ledger",concept:"Arithmetic expressions",archetype:"resource",variants:0,brief:"The last vault owes wax to three galleries. Balance its inventory so the lamplighter can leave.",fields:"The ledger holds crates, perCrate and loose, three whole numbers.",focus:"Combine multiplication and addition in one expression.",task:"Transmit the total number of candles.",strategy:"Multiply the full crates by the candles in each, then add the loose candles.",outline:"Read three counts, multiply two of them, add the third, transmit and leave.",partial:'The full crates contribute data["crates"] * data["perCrate"] candles.',explanation:"Each identical crate contributes perCrate candles. Multiplication counts the packed candles, and addition includes the loose stock.",makeData(e){const a={crates:e.int(2,8),perCrate:e.int(3,9),loose:e.int(1,12)};return{data:a,answer:a.crates*a.perCrate+a.loose}},python:'answer = data["crates"] * data["perCrate"] + data["loose"]',javascript:"const answer = data.crates * data.perCrate + data.loose;"})];function $(e,a,t){const n=e.start,i=e.cells.filter(([r,s])=>(r+s)%2===0&&Math.abs(r-n[0])+Math.abs(s-n[1])<=8);for(const[r,s]of i.slice(0,t).entries())A(e,"enemy",s,"moth-"+r,{ai:"guard",health:a.int(2,5),damage:1});return Math.min(t,i.length)}const ve=[{id:"seedcatchers",title:"The Seedcatcher’s Run",concept:"While loops",archetype:"collection",adaptive:!0,variants:14,brief:"Frost scattered the seed lanterns across the nursery. Keep collecting while a lantern remains, then carry the seeds to the frontier gate.",objectives:["Collect every seed shard.","Reach the nursery exit."],learningObjective:"Refresh a query inside a while loop so the loop can finish.",allowedMethods:[...x,"findNearestItem"],starter:m(`seed = hero.findNearestItem()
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
}`),hints:w("A loop can repeat until a search stops finding seeds.","Search after each pickup. The old target still points at the tile you just visited.","hero.findNearestItem() returns an item or an empty result. Its x and y work with hero.moveXY().","Find a seed. While it exists, walk to it and find another one. Finally walk to the exit.","Put seed = hero.findNearestItem() inside the loop after the move.","Each pickup reduces the number of remaining seeds. A new search eventually yields an empty value, ending the loop. Then move to the exit from hero.getData()."),world(e,a){const t=R(e,a),n=p(e,a,2,6);return t.cells.slice(0,n).forEach((i,r)=>A(t,"shard",i,"seed-"+r)),{...t,goals:[S("shard",n),y],budget:210}}},{id:"moth-watch",title:"Moth Watch",concept:"Repeating combat actions",archetype:"combat",adaptive:!0,variants:14,brief:"Paper moths have nested in the west watchtower. Call the search anew after each strike until the tower is clear.",objectives:["Defeat every watchtower moth.","Ring the watch at the exit."],learningObjective:"Use a fresh enemy query as a loop condition.",allowedMethods:[...x,...K],starter:m(`moth = hero.findNearestEnemy()
# Keep striking while a moth remains.`,`let moth = hero.findNearestEnemy();
// Keep striking while a moth remains.`),solutions:f(`moth = hero.findNearestEnemy()
while moth:
    hero.attack(moth)
    moth = hero.findNearestEnemy()`,`let moth = hero.findNearestEnemy();
while (moth) {
  hero.attack(moth);
  moth = hero.findNearestEnemy();
}`),hints:w("The number of moths varies between watches.","Choose one live target for each strike. Search again when the strike finishes.","hero.findNearestEnemy() gives a live target for hero.attack(target).","Search, strike while a target remains, search again, leave the tower.","Try refreshing moth on the last line inside the loop.","A moth can need more than one hit, and a defeated moth disappears from the search. One search-and-strike loop handles both cases."),world(e,a){const t=_(e,a),n=$(t,e,p(e,a,2,4));return{...t,goals:[V(n),y],budget:180}}},g({id:"weather-vane",title:"The Weather Vane",concept:"Boolean branches",archetype:"puzzle",dispatch:!0,variants:4,brief:"The reed ferry must choose one of three landing lights before the weather closes in.",fields:"Each watch reports two flags, flood and wind. Choose seal 2 during a flood, seal 1 for wind alone, and seal 0 in calm weather.",focus:"Use an ordered if/else decision when one condition takes priority.",task:"Transmit the correct landing index.",strategy:"A flood overrides the wind report. Check it first.",outline:"Test flood, otherwise test wind, otherwise choose calm. Deliver the chosen number.",partial:"Start with the flood case and assign answer = 2.",explanation:"Checking flood first handles simultaneous hazards correctly. The remaining branches distinguish wind from calm weather.",makeData(e){const a={flood:e.int(0,2)===0,wind:e.int(0,1)===1};return{data:a,answer:a.flood?2:a.wind?1:0,postCount:3}},python:`if data["flood"]:
    answer = 2
elif data["wind"]:
    answer = 1
else:
    answer = 0`,javascript:`let answer = 0;
if (data.flood) answer = 2;
else if (data.wind) answer = 1;`}),g({id:"first-harvest",title:"The First Harvest",concept:"Counters and thresholds",archetype:"resource",brief:"The nursery owes the river villages a full seed shipment. Determine the first day its stores can meet the promise.",fields:"harvests lists positive daily yields. quota is the promised total. Count days starting at one.",focus:"Accumulate a running total until it reaches a target.",task:"Transmit the first day on which the cumulative harvest meets quota.",strategy:"Track both the total grown and the number of days used.",outline:"While the total is below quota, add the next harvest and advance the day.",partial:"Keep total = 0 and index = 0 before entering the loop.",explanation:"Read harvests[index] before incrementing index. When the loop stops, index counts the contributing days, including the final one.",makeData(e,a){const t=e.numbers(p(e,a,5,12),2,11),n=e.int(1,t.length),i=t.slice(0,n-1).reduce((r,s)=>r+s,0);return{data:{harvests:t,quota:i+e.int(1,t[n-1])},answer:n}},python:`answer = 0
total = 0
while total < data["quota"]:
    total += data["harvests"][answer]
    answer += 1`,javascript:`let answer = 0, total = 0;
while (total < data.quota) {
  total += data.harvests[answer];
  answer++;
}`}),{id:"reed-courier",title:"The Reed Courier",concept:"Persistent orders",archetype:"escort",adaptive:!0,variants:14,brief:"A courier carries the original frontier charter. Give the courier a destination, then advance the watch while the charter is in transit.",objectives:["Guide the courier safely to the marked exit."],learningObjective:"Issue an order once and advance simulation time while it executes.",allowedMethods:["getData","findFriends","command","wait","getTick"],starter:m(`courier = hero.findFriends()[0]
arch = hero.getData()["exit"]
# Order the courier to move to arch.`,`const courier = hero.findFriends()[0];
const arch = hero.getData().exit;
// Order the courier to move to arch.`),solutions:f(`courier = hero.findFriends()[0]
arch = hero.getData()["exit"]
hero.command(courier, "move", arch)
hero.wait(90)`,`const courier = hero.findFriends()[0];
const arch = hero.getData().exit;
hero.command(courier, "move", arch);
hero.wait(90);`,!1),hints:w("Allies can keep following an order after your code reaches the next line.","Choose the courier from the friendly units and use the exit record as its destination.",'hero.command(unit, "move", target) orders an ally to travel. hero.wait(ticks) advances time.',"Read the friend, read the exit, issue the order, wait for the journey.","The first friend is hero.findFriends()[0].","The courier advances on each tick. A single persistent movement order followed by enough waiting delivers the charter."),world(e,a){const t=R(e,a),n=new Set([t.start.join(",")]),i=t.cells.find(r=>N(t.map,r,t.exit,n).length>3);return A(t,"ally",i??t.cells[0],"charter-courier"),{...t,goals:[{type:"escort",target:"charter-courier",...C(t.exit)}],budget:95}}},g({id:"ferry-load",title:"The Ferry Load",concept:"Loop guards",archetype:"resource",brief:"Passengers must board in queue order. The ferry leaves as soon as the next pack would exceed its load limit.",fields:"packs gives the waiting weights in order. limit is the maximum total allowed.",focus:"Test an array boundary before reading the next value.",task:"Transmit how many leading packs fit without skipping anyone.",strategy:"Keep a running weight. Stop before adding the first pack that would exceed the limit.",outline:"While there is a next pack and its addition stays within the limit, accept it and advance.",partial:"Check index < len(packs) in Python or index < packs.length in JavaScript before accessing packs[index].",explanation:"The first failed weight test ends the queue. Testing the boundary first also handles the case where every pack fits.",makeData(e,a){const t=e.numbers(p(e,a,5,12),2,14),n=e.int(1,t.reduce((s,o)=>s+o)+4);let i=0,r=0;for(const s of t){if(r+s>n)break;r+=s,i++}return{data:{packs:t,limit:n},answer:i}},python:`packs = data["packs"]
answer = 0
weight = 0
while answer < len(packs) and weight + packs[answer] <= data["limit"]:
    weight += packs[answer]
    answer += 1`,javascript:`let answer = 0, weight = 0;
while (answer < data.packs.length && weight + data.packs[answer] <= data.limit) {
  weight += data.packs[answer++];
}`}),{id:"lantern-drill",title:"The Lantern Drill",concept:"Nested repetition",archetype:"navigation",adaptive:!0,variants:14,brief:"A surveyor recorded the path in runs. Each entry in data.runs contains a direction (N, E, S or W) and the number of tiles to walk.",objectives:["Decode the runs and reach the exit using one-tile movement."],learningObjective:"Repeat a direction the requested number of times, then read the next instruction.",allowedMethods:["getData",...U],starter:m(`runs = hero.getData()["runs"]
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
}`,!1),hints:w("One instruction can represent many identical steps.","Use one counter for the current instruction and another for its remaining tile count.","hero.getData() supplies runs. Move with hero.moveUp(), moveRight(), moveDown() and moveLeft().","For each pair, repeat its direction exactly its length times.","A north run of length two means calling hero.moveUp() twice.","The inner loop consumes one run, while the outer loop advances to the next. The route changes between surveys."),world(e,a){const t=R(e,a),n=N(t.map,t.start,t.exit),i=[];for(let r=1;r<n.length;r++){const[s,o]=n[r],[h,l]=n[r-1],c=s>h?"E":s<h?"W":o>l?"S":"N";i.at(-1)?.[0]===c?i.at(-1)[1]++:i.push([c,1])}return t.data.runs=i,{...t,goals:[y],budget:n.length+3}}},{id:"last-watch",title:"The Last Watch",concept:"Conditional defense",archetype:"defense",adaptive:!0,variants:14,review:!0,brief:"Keep the flood bell safe for the length of the watch. During each tick, strike a nearby moth when one remains, otherwise hold your ground.",objectives:["Clear the moth patrol.","Hold the bell for the full watch in data.watch."],learningObjective:"Combine a time condition with a choice between combat and waiting.",allowedMethods:["getData","getTick","wait",...K],starter:m(`watch = hero.getData()["watch"]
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
}`,!1),hints:w("A defender has something to do even when there is nothing to attack.","Use the current tick and the presence of enemies to decide when to finish.","hero.getTick(), hero.findNearestEnemy(), hero.attack(target) and hero.wait(1) are available.","While the watch is unfinished or a moth lives, attack the nearest moth if possible and wait otherwise.","In the empty-target branch, call hero.wait(1) so time advances.","Queries alone do not advance simulation time. Both branches take a real action, which lets the watch end after the patrol is cleared."),world(e,a){const t=_(e,a),n=$(t,e,p(e,a,2,4));return t.data.watch=e.int(16,32),{...t,goals:[V(n),{type:"survive",count:t.data.watch}],budget:170}}}],be=[{id:"brass-procession",title:"The Brass Procession",concept:"For loops and lists",archetype:"navigation",adaptive:!0,variants:14,brief:"Brass survey posts mark the caravan road. data.posts is a list of coordinate records. Light every post and return to the exit.",objectives:["Light all survey beacons by walking onto them.","Reach the caravan gate."],learningObjective:"Visit each record in a list with a for loop.",allowedMethods:x,starter:m(`posts = hero.getData()["posts"]
for post in posts:
    # Use the coordinates of this post.
    pass`,`const posts = hero.getData().posts;
for (const post of posts) {
  // Use the coordinates of this post.
}`),solutions:f(`for post in hero.getData()["posts"]:
    hero.moveXY(post["x"], post["y"])`,`for (const post of hero.getData().posts) {
  hero.moveXY(post.x, post.y);
}`),hints:w("The same operation applies to every record in the list.","At each iteration, post holds just one coordinate record.","hero.getData() supplies posts and exit. Walking onto a beacon with hero.moveXY() lights it.","For each post, move to its x and y. After the loop, go to the exit.",'Inside the Python loop, read post["x"] and post["y"].',"An iteration variable is replaced by the next list element automatically. The same loop lights any number of beacons."),world(e,a){const t=R(e,a),n=t.cells.slice(0,p(e,a,3,6));return t.data.posts=n.map(C),n.forEach((i,r)=>A(t,"beacon",i,"brass-"+r)),{...t,goals:[J("beacon",n.length),y],budget:230}}},g({id:"foundry-toll",title:"The Foundry Toll",concept:"Parallel lists",archetype:"resource",brief:"A toll keeper prices each wagon by its unique metal grade. Reconstruct the caravan’s full invoice.",fields:"weights and rates have matching indices. Each wagon costs its weight times its rate.",focus:"Pair values from two lists using a shared index.",task:"Transmit the total invoice.",strategy:"Walk along the indices and add one corresponding product at a time.",outline:"Start at zero. For every index i, add weights[i] times rates[i].",partial:'Use range(len(data["weights"])) or a loop from zero through data.weights.length - 1.',explanation:"The index links each wagon to its own rate. Multiplying the two overall sums would charge unrelated wagons at each other’s rates.",makeData(e,a){const t=p(e,a,4,10),n=e.numbers(t,2,12),i=e.numbers(t,1,7);return{data:{weights:n,rates:i},answer:n.reduce((r,s,o)=>r+s*i[o],0)}},python:`answer = 0
for i in range(len(data["weights"])):
    answer += data["weights"][i] * data["rates"][i]`,javascript:`let answer = 0;
for (let i = 0; i < data.weights.length; i++) answer += data.weights[i] * data.rates[i];`}),g({id:"vesper-wells",title:"The Vesper Wells",concept:"Minimum-cost selection",archetype:"optimization",dispatch:!0,brief:"The driest caravan must choose a well using travel and pumping costs.",fields:"wells lists [outbound, return, pump] costs. Pick the lowest total, breaking ties at the lowest index.",focus:"Track the best index as candidate costs arrive.",task:"Transmit the cheapest well’s zero-based index.",strategy:"Remember both the cheapest cost so far and the index that supplied it.",outline:"Measure each well, replace the winner only on a strictly lower total, then deliver its index.",partial:"A helper such as cost(well) can add the three entries in a well record.",explanation:"Initializing from well zero gives a valid candidate. Updating only on a smaller cost preserves the earliest member of a tie.",makeData(e,a){const t=Array.from({length:p(e,a,3,6)},()=>e.numbers(3,1,13)),n=t.map(i=>i.reduce((r,s)=>r+s));return{data:{wells:t},answer:n.indexOf(Math.min(...n)),postCount:t.length}},python:`def cost(well):
    return well[0] + well[1] + well[2]
answer = 0
for i in range(1, len(data["wells"])):
    if cost(data["wells"][i]) < cost(data["wells"][answer]):
        answer = i`,javascript:`function cost(well) { return well[0] + well[1] + well[2]; }
let answer = 0;
for (let i = 1; i < data.wells.length; i++) {
  if (cost(data.wells[i]) < cost(data.wells[answer])) answer = i;
}`}),g({id:"canvas-cut",title:"The Canvas Cut",concept:"Functions and integer division",archetype:"resource",brief:"Dust tears each awning separately. Count the lengths of canvas needed for the repair crew.",fields:"lengths lists awning lengths. A roll covers width units. Leftovers from one awning cannot be shared with another.",focus:"Define a small function for rounding a quotient upward.",task:"Transmit the total whole rolls for all awnings.",strategy:"Round each individual awning’s roll count upward before adding it to the total.",outline:"Define rolls(length). For every length, add rolls(length).",partial:"For positive integers, (length + width - 1) // width rounds upward in Python.",explanation:"The last partly covered patch still consumes a roll. The helper applies this rule once per awning, including when the length divides exactly.",makeData(e,a){const t=e.int(3,8),n=e.numbers(p(e,a,4,10),2,40);return{data:{width:t,lengths:n},answer:n.reduce((i,r)=>i+Math.ceil(r/t),0)}},python:`def rolls(length):
    return (length + data["width"] - 1) // data["width"]
answer = 0
for length in data["lengths"]:
    answer += rolls(length)`,javascript:`function rolls(length) { return Math.ceil(length / data.width); }
let answer = 0;
for (const length of data.lengths) answer += rolls(length);`}),g({id:"seal-reader",title:"The Seal Reader",concept:"Ordered accumulation",archetype:"puzzle",brief:"The oasis seal must hear the sound of its name in order. Reconstruct the rolling mark used by the old guild.",fields:"marks is a row of digits. Start at zero and, for each digit, multiply the current mark by seven, add the digit, then take the remainder modulo 97.",focus:"Update an accumulator whose value depends on the order of inputs.",task:"Transmit the final guild mark.",strategy:"Reduce the running mark after every digit.",outline:"Set mark to zero. For each digit, update mark to (7 × mark + digit) modulo 97.",partial:"The remainder operator is %. Keep only one running value.",explanation:"Each digit changes the arithmetic state inherited by the next digit. The remainder keeps the result between zero and 96.",makeData(e,a){const t=e.numbers(p(e,a,5,11),0,9);return{data:{marks:t},answer:t.reduce((n,i)=>(7*n+i)%97,0)}},python:`answer = 0
for digit in data["marks"]:
    answer = (7 * answer + digit) % 97`,javascript:`let answer = 0;
for (const digit of data.marks) answer = (7 * answer + digit) % 97;`}),{id:"glass-sentinels",title:"The Glass Sentinels",concept:"Selecting a live target",archetype:"combat",adaptive:!0,variants:14,brief:"A single cracked sentinel holds the gate’s resonance. Find the sentinel with the lowest health, speak its id, defeat it and reach the arch. Health values are distinct.",objectives:["Identify the weakest enemy by speaking its id.","Defeat the chosen sentinel.","Enter the arch."],learningObjective:"Scan world entities and retain the one with the smallest property.",allowedMethods:[...x,"findEnemies","attack","say"],starter:m(`guards = hero.findEnemies()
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
while (hero.findEnemies().some(guard => guard.id === chosen.id)) hero.attack(chosen);`),hints:w("The cracked sentinel has the smallest current health.","Compare every candidate to the best candidate already seen.","hero.findEnemies() returns records with id and health. hero.say() identifies your selection and hero.attack() strikes it.","Find the smallest-health guard, speak its id, strike until defeated, then leave.","Start chosen with the first member of the enemy list.","Holding the winning guard record lets the same program name and fight it. Other guards stay still, so only the cracked sentinel needs to fall."),world(e,a){const t=_(e,a),n=p(e,a,3,5),i=e.shuffle([2,3,4,5,6,7,8]).slice(0,n),o=t.cells.filter(([h,l])=>h>=3&&h<t.map[0].length-3&&l>1&&l<t.map.length-2&&(h+l)%2===0).slice(0,n).map((h,l)=>A(t,"enemy",h,"glass-"+l,{ai:"idle",health:i[l]})).reduce((h,l)=>h.health<l.health?h:l);return{...t,goals:[j(o.id),{type:"defeat",target:o.id},y],budget:130}}},g({id:"cistern-ridge",title:"The Cistern Ridge",concept:"Successive differences",archetype:"optimization",brief:"Pack animals drink on every uphill stretch of the ridge. Calculate the water needed for the whole crossing.",fields:"heights lists elevations in travel order. Each unit of rise needs one unit of water. Flat and downhill stretches cost zero.",focus:"Compare neighboring values while traversing a sequence.",task:"Transmit the total ascent.",strategy:"Compare each height with the previous one and add only positive differences.",outline:"Begin at index one. For each next height, add its rise if positive.",partial:"rise = heights[i] - heights[i - 1] compares one pair.",explanation:"Each edge of the route contributes independently. Skipping flat and downhill edges counts exactly the uphill distance.",makeData(e,a){const t=e.numbers(p(e,a,5,12),1,28);return{data:{heights:t},answer:t.reduce((n,i,r)=>n+(r?Math.max(0,i-t[r-1]):0),0)}},python:`heights = data["heights"]
answer = 0
for i in range(1, len(heights)):
    answer += max(0, heights[i] - heights[i - 1])`,javascript:`let answer = 0;
for (let i = 1; i < data.heights.length; i++) answer += Math.max(0, data.heights[i] - data.heights[i - 1]);`}),g({id:"trade-winds",title:"The Trade Winds",concept:"Function decomposition",archetype:"resource",review:!0,brief:"A convoy pays two tariffs for every signed contract. Write a price function that the quartermaster can reuse.",fields:"Each contract is [units, unitPrice, fragile]. Add a handling fee of 3 for every fragile contract, then a flat stamp of 2 for every contract.",focus:"Separate one record’s calculation from a loop over the full ledger.",task:"Transmit the total stamped contract value.",strategy:"Compute one contract’s base price and both additions inside a helper.",outline:"Define price(contract), add that result for every contract, transmit and leave.",partial:"The base for a contract is contract[0] * contract[1].",explanation:"The fragile flag changes only its own fee, while the stamp applies to each record. A helper makes these two rules easy to check.",makeData(e,a){const t=Array.from({length:p(e,a,3,9)},()=>[e.int(1,12),e.int(2,8),e.int(0,1)===1]);return{data:{contracts:t},answer:t.reduce((n,[i,r,s])=>n+i*r+2+(s?3:0),0)}},python:`def price(contract):
    cost = contract[0] * contract[1] + 2
    if contract[2]: cost += 3
    return cost
answer = 0
for contract in data["contracts"]:
    answer += price(contract)`,javascript:`function price(c) { return c[0] * c[1] + 2 + (c[2] ? 3 : 0); }
let answer = 0;
for (const c of data.contracts) answer += price(c);`})],W=["rowan","lark","moss","flint","star","reel","heron","vale"];function ee(e,a){const t=Array.from({length:a},(i,r)=>Array.from({length:e},(s,o)=>!o||!r||o===e-1||r===a-1?"#":".")),n=[e-2,a-2];return t[n[1]][n[0]]="E",{map:t.map(i=>i.join("")),start:[1,1],exit:n,entities:[],data:{exit:C(n)}}}const ke=[g({id:"house-register",title:"The House Register",concept:"Dictionary lookup",archetype:"puzzle",brief:"The archive seals arrivals with a two-stage house code. Follow the registry entries for today’s courier.",fields:"courier is a name. houses maps courier names to houses, and codes maps houses to numeric seals.",focus:"Use one dictionary lookup as the key for a second lookup.",task:"Transmit the seal number of the courier’s house.",strategy:"Find the courier’s house before looking up its seal.",outline:"Read courier, look up its house, look up that house’s code, transmit the code.",partial:'In Python, house = data["houses"][data["courier"]] performs the first lookup.',explanation:"Each map encodes one relationship. The courier name gives a house key that is valid in the codes map.",makeData(e,a){const t=e.shuffle(["nilo","orla","fenn","vasha","miri","tavi","oren","roka"]).slice(0,p(e,a,4,8)),n=Object.fromEntries(t.map(s=>[s,e.pick(W)])),i=Object.fromEntries(W.map((s,o)=>[s,o*11+e.int(1,9)])),r=e.pick(t);return{data:{courier:r,houses:n,codes:i},answer:i[n[r]]}},python:`house = data["houses"][data["courier"]]
answer = data["codes"][house]`,javascript:`const house = data.houses[data.courier];
const answer = data.codes[house];`}),{id:"lantern-gallery",title:"The Lantern Gallery",concept:"Nested loops over a grid",archetype:"collection",adaptive:!0,variants:14,brief:"A tiled ice mosaic contains unlit lamps. data.lamps is a rectangular matrix. A 1 at row r, column c marks a beacon at world (c + 2, r + 2).",objectives:["Light every marked lamp in the matrix.","Reach the exit."],learningObjective:"Translate row and column indices into world coordinates.",allowedMethods:x,starter:m(`lamps = hero.getData()["lamps"]
# Scan row indices first, then columns.`,`const lamps = hero.getData().lamps;
// Scan row indices first, then columns.`),solutions:f(`lamps = hero.getData()["lamps"]
for r in range(len(lamps)):
    for c in range(len(lamps[r])):
        if lamps[r][c]: hero.moveXY(c + 2, r + 2)`,`const lamps = hero.getData().lamps;
for (let r = 0; r < lamps.length; r++) {
  for (let c = 0; c < lamps[r].length; c++) {
    if (lamps[r][c]) hero.moveXY(c + 2, r + 2);
  }
}`),hints:w("A matrix is a list of rows, each holding a list of cells.","Work left to right inside each row before advancing to the next row.","Read lamps through hero.getData(), then use hero.moveXY(column + 2, row + 2) for lit matrix entries.","Visit each row. Visit each cell of that row. When its value is one, move to its mapped world tile.","The matrix access is lamps[r][c], but the hero coordinates begin with c.","The two nested loops visit every coordinate exactly once. The two-tile offset converts mosaic coordinates to room coordinates."),world(e,a){const t=p(e,a,4,7),n=p(e,a,3,5),i=ee(t+4,n+4),r=e.shuffle(Array.from({length:t*n},(s,o)=>o)).slice(0,e.int(3,8));i.data.lamps=Array.from({length:n},()=>Array(t).fill(0));for(const s of r){const o=s%t,h=Math.floor(s/t);i.data.lamps[h][o]=1,A(i,"beacon",[o+2,h+2],"lamp-"+s)}return{...i,goals:[J("beacon",r.length),y],budget:135}}},g({id:"coal-ledger",title:"The Coal Ledger",concept:"Grouping records",archetype:"resource",brief:"Three foundries share the same loading dock. Restore the dock ledger with a total for every foundry.",fields:"deliveries lists [foundry, weight] pairs. Send a dictionary or object whose keys are the foundries that occur and whose values are their total weights.",focus:"Group repeated labels by building a dictionary of running totals.",task:"Transmit the per-foundry totals as one record.",strategy:"When a foundry first appears, initialize its total to zero before adding its load.",outline:"Start an empty map. For each pair, add weight under the foundry key.",partial:"In Python, totals.get(name, 0) supplies zero for a new key.",explanation:"The dictionary combines shipments regardless of their order. Keys absent from the shipments need no entry.",makeData(e,a){const t=Array.from({length:p(e,a,5,12)},()=>[e.pick(["ash","slate","brine","gale"]),e.int(1,13)]),n={};for(const[i,r]of t)n[i]=(n[i]??0)+r;return{data:{deliveries:t},answer:n}},python:`answer = {}
for name, weight in data["deliveries"]:
    answer[name] = answer.get(name, 0) + weight`,javascript:`const answer = {};
for (const [name, weight] of data.deliveries) answer[name] = (answer[name] || 0) + weight;`}),{id:"silver-convoy",title:"The Silver Convoy",concept:"Multi-unit coordination",archetype:"unit command",adaptive:!0,variants:14,brief:"The archivists carry different keys to their own lockrooms. data.rooms maps each friendly unit id to the coordinate record it must reach.",objectives:["Order every archivist to their assigned lockroom.","Carry the convoy charter to the exit."],learningObjective:"Join an entity list with a destination dictionary to coordinate multiple units.",allowedMethods:[...x,"findFriends","command","wait"],starter:m(`rooms = hero.getData()["rooms"]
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
hero.wait(25);`),hints:w("Each ally needs its own destination.","Use the ally id as the key in rooms.",'hero.findFriends() lists your crew. hero.command(ally, "move", rooms[ally.id]) assigns a destination.',"Read rooms, assign each ally its own coordinate, wait for arrivals, then travel to the exit.","rooms[ally.id] is already the whole target record, so it can be passed directly to the command.","The units act concurrently on persistent orders. A shared dictionary keeps the unit-to-room pairing correct when the convoy changes."),world(e,a){const t=p(e,a,2,5),n=e.int(9,13),i=ee(n,t+4),r=e.shuffle(W).slice(0,t),s=[];i.data.rooms={},r.forEach((h,l)=>{const c=l+2,d=A(i,"ally",[e.int(1,3),c],h),u={x:e.int(5,n-2),y:c};i.data.rooms[h]=u,s.push({type:"escort",target:d.id,...u})});const o=s.map(h=>"Guide "+h.target+" to the lockroom at ("+h.x+", "+h.y+").");return{...i,goals:[...s,y],objectives:[...o,"Carry the convoy charter to the exit."],budget:100}}},g({id:"frost-stencil",title:"The Frost Stencil",concept:"Matrix transpose",archetype:"puzzle",brief:"A lens maker mounted an etched glass plate sideways. Rewrite the stencil so the rows become columns.",fields:"grid is a rectangular matrix of integers. Transmit its transpose as a list of lists.",focus:"Construct a new matrix with interchanged row and column indices.",task:"Transmit the transposed stencil.",strategy:"Make one output row for each column of the input.",outline:"For each input column c, build a row by reading grid[r][c] for every input row r.",partial:"A matrix with three rows and five columns transposes to five rows with three entries each.",explanation:"The outer loop walks the old columns and the inner loop walks the old rows. This places every grid[r][c] at output[c][r].",makeData(e,a){const t=p(e,a,3,6),n=e.int(2,5),i=Array.from({length:n},()=>e.numbers(t,0,9));return{data:{grid:i},answer:Array.from({length:t},(r,s)=>i.map(o=>o[s]))}},python:`grid = data["grid"]
answer = []
for c in range(len(grid[0])):
    column = []
    for row in grid: column.append(row[c])
    answer.append(column)`,javascript:`const grid = data.grid, answer = [];
for (let c = 0; c < grid[0].length; c++) {
  const column = [];
  for (const row of grid) column.push(row[c]);
  answer.push(column);
}`}),g({id:"bell-pairs",title:"The Bell Pairs",concept:"Unordered pairs",archetype:"puzzle",brief:"Two bells can resonate when their pitches sum to the tower’s tuning number. Count the distinct pairs of bells.",fields:"pitches lists individual bell pitches, possibly repeated. tone is the target sum. Index pairs count once and a bell cannot pair with itself.",focus:"Use nested loops that visit each unordered pair once.",task:"Transmit the number of resonant pairs.",strategy:"For each first index i, examine only later indices for the second bell.",outline:"Loop i, loop j from i + 1, count matches to tone.",partial:"The second Python range begins at i + 1. Two equal values in different positions can form a pair.",explanation:"Restricting j to later bells excludes self-pairs and prevents counting the same two positions in reverse order.",makeData(e,a){const t=e.numbers(p(e,a,6,14),1,11),n=t[0]+t[1];let i=0;return t.forEach((r,s)=>t.slice(s+1).forEach(o=>{r+o===n&&i++})),{data:{pitches:t,tone:n},answer:i}},python:`pitches = data["pitches"]
answer = 0
for i in range(len(pitches)):
    for j in range(i + 1, len(pitches)):
        if pitches[i] + pitches[j] == data["tone"]: answer += 1`,javascript:`const p = data.pitches;
let answer = 0;
for (let i = 0; i < p.length; i++) {
  for (let j = i + 1; j < p.length; j++) if (p[i] + p[j] === data.tone) answer++;
}`}),g({id:"snow-line",title:"The Snow Line",concept:"Grid neighborhoods",archetype:"defense",brief:"The north wall needs one brace for every side of an ice field exposed to air.",fields:"ice is a rectangular grid of 0 (air) and 1 (ice). Outside the grid is air. Count exposed sides of all ice tiles using four directions.",focus:"Check grid boundaries before looking up orthogonal neighbors.",task:"Transmit the total number of braces.",strategy:"An ice cell contributes one brace for each orthogonal neighbor that is air or outside the grid.",outline:"For each ice cell, test north, east, south and west. Increment the count for every exposed side.",partial:"A single isolated ice cell contributes four braces.",explanation:"An edge shared by two ice cells is internal. Applying the four tests to each occupied cell counts all exterior and hole-boundary sides exactly once.",makeData(e,a){const t=p(e,a,4,7),n=e.int(3,6),i=Array.from({length:n},()=>e.numbers(t,0,1));let r=0;return i.forEach((s,o)=>s.forEach((h,l)=>{if(h)for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]])i[o+d]?.[l+c]||r++})),{data:{ice:i},answer:r}},python:`ice = data["ice"]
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
}`}),g({id:"crew-seals",title:"The Crew Seals",concept:"Predicate functions",archetype:"unit command",dispatch:!0,review:!0,brief:"An archivist needs a crew licensed in both climbing and repair. Dispatch the earliest crew that meets both requested ratings.",fields:"teams lists records with climb and repair. need gives the two minimum ratings. At least one team meets both.",focus:"Separate eligibility tests into a reusable two-condition predicate.",task:"Transmit the first eligible team’s index.",strategy:"A team qualifies only when each rating meets its own minimum. Preserve the first qualifying index.",outline:"Define qualifies(team), scan in order, stop on the first passing team.",partial:'Check team["climb"] >= need["climb"] and then check repair.',explanation:"A strong climbing score cannot replace a weak repair score. Breaking on the first successful predicate settles the stated tie rule.",makeData(e,a){const t=p(e,a,3,6),n={climb:e.int(3,8),repair:e.int(3,8)},i=Array.from({length:t},()=>({climb:e.int(1,9),repair:e.int(1,9)}));return i[e.int(0,t-1)]={climb:n.climb+1,repair:n.repair},{data:{teams:i,need:n},answer:i.findIndex(r=>r.climb>=n.climb&&r.repair>=n.repair),postCount:t}},python:`need = data["need"]
def qualifies(t):
    return t["climb"] >= need["climb"] and t["repair"] >= need["repair"]
for answer in range(len(data["teams"])):
    if qualifies(data["teams"][answer]): break`,javascript:`function qualifies(t) { return t.climb >= data.need.climb && t.repair >= data.need.repair; }
let answer = 0;
while (!qualifies(data.teams[answer])) answer++;`})];function se(e,a){return!a||a<3&&e.int(0,3)===0?e.int(1,12):Array.from({length:e.int(2,3)},()=>se(e,a-1))}const xe=`data = hero.getData()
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
    else: hero.moveDown()`,Te=`const data = hero.getData(), tiles = hero.getMap();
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
}`,De=[g({id:"star-order",title:"The Order of Stars",concept:"Stable sorting",archetype:"optimization",brief:"The observatory requests telescope time by night. Preserve filing order for observations scheduled on the same night.",fields:"orders is a list of [id, night] pairs. Return the ids sorted by ascending night, keeping original order in a tie.",focus:"Use a stable ordering to preserve the meaning of ties.",task:"Transmit the ordered list of observation ids.",strategy:"Insert each new order after earlier orders with the same night.",outline:"Build a sorted list by moving an order left only while the preceding night is larger.",partial:"Compare with > rather than >= when shifting earlier observations.",explanation:"Equal-night entries never pass one another. A stable built-in sort by night also satisfies the filing rule.",makeData(e,a){const t=p(e,a,5,11),i=e.shuffle(Array.from({length:t},(r,s)=>"star-"+(s+1))).map(r=>[r,e.int(1,4)]);return{data:{orders:i},answer:i.map((r,s)=>[r[1],s,r[0]]).sort((r,s)=>r[0]-s[0]||r[1]-s[1]).map(r=>r[2])}},python:`ordered = []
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
const answer = ordered.map(entry => entry[0]);`}),g({id:"eclipse-table",title:"The Eclipse Table",concept:"Binary search",archetype:"puzzle",brief:"An eclipse may fall between recorded dates. Find its insertion point in the sorted almanac.",fields:"dates is sorted in nondecreasing order. Return the first index whose date is at least target, or the length if none qualifies.",focus:"Use a half-open search interval to locate a lower bound.",task:"Transmit the lower-bound index.",strategy:"Keep a range [lo, hi). Discard the half whose values cannot contain the first qualifying index.",outline:"While lo is less than hi, test the middle. Move lo past a value below target, otherwise move hi to the middle.",partial:"Start lo at zero and hi at the number of dates.",explanation:"When lo meets hi, all earlier positions are below the target. This also finds the first duplicate and handles both ends of the table.",makeData(e,a){const t=e.numbers(p(e,a,8,16),1,24).sort((r,s)=>r-s),n=e.pick([t[0]-1,t.at(-1)+1,e.pick(t),e.int(1,24)]),i=t.findIndex(r=>r>=n);return{data:{dates:t,target:n},answer:i<0?t.length:i}},python:`dates = data["dates"]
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
const answer = lo;`}),g({id:"comet-chant",title:"The Comet Chant",concept:"Recursive trees",archetype:"puzzle",brief:"Every branch of the comet choir folds into smaller harmonies. Recover the total energy in its leaves.",fields:"choir is a nested tree. An integer is a leaf with that energy. A list contains the child branches.",focus:"Separate a recursive base case from recursive calls on children.",task:"Transmit the sum of every leaf’s energy.",strategy:"Return an integer leaf immediately. For a list, sum the answers of its children.",outline:"Define energy(node); add the result of energy(child) for each branch, then call it on choir.",partial:"Python can test isinstance(node, list). JavaScript can test Array.isArray(node).",explanation:"Each recursive step moves one level closer to a leaf. At a leaf the computation stops, so each integer contributes once.",makeData(e){const a=se(e,3),t=a.flat(1/0);return{data:{choir:a},answer:t.reduce((n,i)=>n+i,0)}},python:`def energy(node):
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
const answer = energy(data.choir);`}),g({id:"orbital-dial",title:"The Orbital Dial",concept:"Finite-state machines",archetype:"puzzle",dispatch:!0,brief:"Four observatories share a mechanical selector. Decode its order-sensitive signal sequence and light the final station.",fields:'start is a station from 0 to 3. For each pulse in order, "+" advances one modulo four, "-" reverses one, and "*" doubles the current station modulo four.',focus:"Model a state transition for each input symbol.",task:"Transmit the final station number.",strategy:"Keep one mutable station variable and apply exactly one transition per pulse.",outline:"Initialize from start, update for every pulse, then deliver the final state.",partial:"For a reverse step, (state + 3) % 4 wraps zero around to three in both languages.",explanation:"The current state affects what doubling does. Reordering the pulses changes the final state, so they must be processed in sequence.",makeData(e,a){const t=e.int(0,3),n=Array.from({length:p(e,a,5,11)},()=>e.pick(["+","-","*"])),i={"+":[1,2,3,0],"-":[3,0,1,2],"*":[0,2,0,2]};return{data:{start:t,pulses:n},answer:n.reduce((r,s)=>i[s][r],t),postCount:4}},python:`answer = data["start"]
for pulse in data["pulses"]:
    if pulse == "+": answer = (answer + 1) % 4
    elif pulse == "-": answer = (answer + 3) % 4
    else: answer = (2 * answer) % 4`,javascript:`let answer = data.start;
for (const pulse of data.pulses) {
  if (pulse === "+") answer = (answer + 1) % 4;
  else if (pulse === "-") answer = (answer + 3) % 4;
  else answer = (2 * answer) % 4;
}`}),{id:"skybridge",title:"The Unfolding Skybridge",concept:"Shortest grid paths",archetype:"navigation",adaptive:!0,variants:14,brief:"The skybridge folds into a new maze after each crossing. Read the actual map and reach the exit in the minimum number of one-tile steps. In hero.getMap(), # and ~ block movement.",objectives:["Reach the exit by a shortest orthogonal route within the movement budget."],learningObjective:"Use breadth-first search to build a shortest path on an unweighted grid.",allowedMethods:["getData","getMap",...U],starter:m(`data = hero.getData()
tiles = hero.getMap()
# Start a queue at data["start"].`,`const data = hero.getData();
const tiles = hero.getMap();
// Start a queue at data.start.`),solutions:f(xe,Te,!1),hints:w("Search the map before moving the hero. Each step has the same cost.","A queue explores possible routes one step farther at a time. Mark cells when they first enter it.","Read hero.getMap() and hero.getData(). Walk using the four directional methods after finding the route.","Queue start with an empty route. For each reachable neighbor, record the old route plus the new direction. Stop at the exit and play that route.","Keep visited coordinates in a set so a loop in the bridge network cannot expand forever.","Breadth-first search first reaches each cell by a minimum-step route. The exact budget allows that route and rules out extra wandering."),world(e,a){const t=R(e,a);return t.data.start=C(t.start),{...t,goals:[y],budget:N(t.map,t.start,t.exit).length-1}}},g({id:"observing-windows",title:"The Observing Windows",concept:"Greedy interval scheduling",archetype:"optimization",brief:"One skyglass can observe only one transit at a time. Fit the maximum number of complete transits into the night.",fields:"windows contains [start, end] intervals. A transit can start exactly when another ends.",focus:"Choose available intervals by earliest finishing time.",task:"Transmit the maximum number of compatible observations.",strategy:"An early finish leaves the largest remaining portion of the night.",outline:"Sort by end, then take each window whose start is at least the last selected end.",partial:"Keep the end of the last observation and a count of observations accepted.",explanation:"Replacing any first interval in a schedule with the earliest-finishing candidate cannot make later intervals unavailable. Repeating this choice builds a maximum-size schedule.",makeData(e,a){const t=p(e,a,5,9),n=Array.from({length:t},()=>{const r=e.int(0,14);return[r,r+e.int(1,7)]});let i=0;for(let r=1;r<2**t;r++){const s=n.filter((o,h)=>r&1<<h).sort((o,h)=>o[0]-h[0]);s.every((o,h)=>!h||s[h-1][1]<=o[0])&&(i=Math.max(i,s.length))}return{data:{windows:n},answer:i}},python:`windows = sorted(data["windows"], key=lambda w: w[1])
end = -1
answer = 0
for start, finish in windows:
    if start >= end:
        answer += 1
        end = finish`,javascript:`const windows = data.windows.slice().sort((a,b) => a[1]-b[1]);
let end = -1, answer = 0;
for (const [start, finish] of windows) {
  if (start >= end) { answer++; end = finish; }
}`}),g({id:"twin-catalogues",title:"The Twin Catalogues",concept:"Sets and membership",archetype:"puzzle",brief:"The western and eastern observatories independently spotted a comet shower. Send each comet seen by both, in western sighting order, once.",fields:"west and east contain comet names. Repeated sightings use the same name.",focus:"Use membership sets while preserving the order of a separate sequence.",task:"Transmit the list of shared names without duplicates.",strategy:"Use one set for names observed in the east and a second set for names already transmitted.",outline:"Traverse west. Append a name only if east contains it and the output has not already seen it.",partial:'Construct east = set(data["east"]) in Python, or new Set(data.east) in JavaScript.',explanation:"An eastern membership set makes each lookup direct. Walking the western list preserves its ordering, and the sent set removes duplicates.",makeData(e,a){const t=["ember","veil","rush","amber","fin","spire","weft","tide"],n=Array.from({length:p(e,a,5,13)},()=>e.pick(t)),i=Array.from({length:e.int(4,10)},()=>e.pick(t));return{data:{west:n,east:i},answer:n.filter((r,s)=>i.includes(r)&&n.indexOf(r)===s)}},python:`east = set(data["east"])
sent = set()
answer = []
for name in data["west"]:
    if name in east and name not in sent:
        answer.append(name)
        sent.add(name)`,javascript:`const east = new Set(data.east), sent = new Set(), answer = [];
for (const name of data.west) {
  if (east.has(name) && !sent.has(name)) { answer.push(name); sent.add(name); }
}`}),g({id:"folded-orbits",title:"The Folded Orbits",concept:"Recursive choice trees",archetype:"optimization",review:!0,brief:"The last telescope opens when a selection of counterweights balances its target. Count all balanced selections.",fields:"weights lists individual positive counterweights. Each index can be used once. target is the required total. Equal weights at distinct indices are different choices.",focus:"Express a subset problem as take-or-skip recursion.",task:"Transmit the number of distinct balanced selections.",strategy:"At each position, split into two branches: skip the weight or use it once.",outline:"If the remaining target is zero, count one success. If no weights remain or the target is negative, count zero. Otherwise add both recursive branches.",partial:"Both recursive calls must advance the index. Only the take branch subtracts the weight.",explanation:"A root-to-leaf path specifies one unique set of positions. The two branches enumerate disjoint selections, so adding their counts is valid.",makeData(e,a){const t=e.numbers(p(e,a,6,10),1,8),n=e.int(4,15),i=[0];for(const r of t)i.push(...i.map(s=>s+r));return{data:{weights:t,target:n},answer:i.filter(r=>r===n).length}},python:`weights = data["weights"]
def ways(i, left):
    if left == 0: return 1
    if left < 0 or i == len(weights): return 0
    return ways(i + 1, left) + ways(i + 1, left - weights[i])
answer = ways(0, data["target"])`,javascript:`function ways(i, left) {
  if (left === 0) return 1;
  if (left < 0 || i === data.weights.length) return 0;
  return ways(i+1, left) + ways(i+1, left-data.weights[i]);
}
const answer = ways(0, data.target);`})];function B(e){const a=e.length,t=Array.from({length:a},(n,i)=>Array.from({length:a},(r,s)=>i===s?0:1/0));e.forEach((n,i)=>n.forEach(r=>{const[s,o]=Array.isArray(r)?r:[r,1];t[i][s]=Math.min(o,t[i][s])}));for(let n=0;n<a;n++)for(let i=0;i<a;i++)for(let r=0;r<a;r++)t[i][r]=Math.min(t[i][r],t[i][n]+t[n][r]);return t}function je(e,a,t){const n=(h,l)=>h+","+l,i=(h,l)=>Math.abs(h-t[0])+Math.abs(l-t[1]),r=new Map([[n(...a),0]]),s=[{x:a[0],y:a[1],g:0,h:i(...a)}];let o=0;for(;s.length;){s.sort((l,c)=>l.g+l.h-(c.g+c.h)||l.h-c.h||l.y-c.y||l.x-c.x);const h=s.shift();if(h.g===r.get(n(h.x,h.y))){if(o++,h.x===t[0]&&h.y===t[1])return[h.g,o];for(const[l,c]of[[1,0],[0,1],[-1,0],[0,-1]]){const d=h.x+l,u=h.y+c,v=h.g+1,k=n(d,u);e[u]?.[d]&&!"#~".includes(e[u][d])&&v<(r.get(k)??1/0)&&(r.set(k,v),s.push({x:d,y:u,g:v,h:i(d,u)}))}}}throw new Error("No path in A* audit")}const Ae=[g({id:"bellnet",title:"The Bellnet",concept:"Breadth-first graph traversal",archetype:"navigation",brief:"A broken line of signal towers must pass one message using the fewest relays. The survey lists the network by integer tower ids.",fields:"links[i] holds the direct neighbors of tower i. Return the number of edges in a shortest route from start to finish.",focus:"Compute unweighted graph distance using a queue.",task:"Transmit the minimum number of signal hops.",strategy:"Record a distance when you first visit a neighbor. A queue processes all towers at distance k before those at distance k + 1.",outline:"Start with distance zero. Expand neighbors, recording their distance once, then read the distance of finish.",partial:"A distance array initialized to -1 can double as the visited set.",explanation:"The first recorded distance is minimal because a shorter route would have placed the tower in an earlier queue layer.",makeData(e,a){const t=L(e,a),n=e.int(0,t.length-1),i=(n+e.int(1,t.length-1))%t.length;return{data:{links:t,start:n,finish:i},answer:B(t)[n][i]}},python:`links = data["links"]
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
const answer = dist[data.finish];`}),g({id:"silent-district",title:"The Silent District",concept:"Depth-first search",archetype:"defense",brief:"A gate failure sealed part of the underground district. Count how many towers can still hear the starting bell.",fields:"links is an adjacency list, sealed lists inaccessible tower ids, and start is an open tower. Count start as reachable.",focus:"Use a stack and visited set to explore the open connected component.",task:"Transmit the number of reachable open towers.",strategy:"Treat each sealed tower as a wall. Mark a tower before expanding its neighbors.",outline:"Push the start. Repeatedly pop a tower, skip sealed or visited towers, and push the others’ neighbors.",partial:"The answer is the size of the visited set after no unexplored tower remains.",explanation:"Depth-first search follows one branch at a time. The visited set prevents cycles from expanding indefinitely and counts each reachable open tower once.",makeData(e,a){const t=L(e,a),n=e.shuffle(t.map((o,h)=>h)),i=n[0],r=n.slice(1,e.int(2,Math.max(2,Math.floor(n.length/2)))),s=t.map((o,h)=>r.includes(h)?[]:o.filter(l=>!r.includes(l)));return{data:{links:t,start:i,sealed:r},answer:B(s)[i].filter(Number.isFinite).length}},python:`blocked = set(data["sealed"])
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
const answer = seen.size;`}),g({id:"toll-of-ages",title:"The Toll of Ages",concept:"Dynamic programming",archetype:"optimization",brief:"A courier can cross one or two toll spans at a time. Find the cheapest journey to the final span.",fields:"tolls lists positive landing fees. Start on index zero and pay its fee. Each jump advances one or two indices. Finish on the last index and pay its fee.",focus:"Build the optimal cost for a prefix from smaller optimal costs.",task:"Transmit the minimum total toll.",strategy:"Every route to span i arrives from either i−1 or i−2. Compare the best costs already computed for those spans.",outline:"Initialize the first two costs. For every later span, add its toll to the cheaper of the previous two costs.",partial:"best[0] is tolls[0] and best[1] is tolls[0] + tolls[1].",explanation:"The two predecessor sets cover every legal last jump. Taking their minimum yields an optimal prefix, so the final table entry answers the journey.",makeData(e,a){const t=e.numbers(p(e,a,6,13),1,14);function n(i){return i===t.length-1?t[i]:t[i]+Math.min(n(i+1),i+2<t.length?n(i+2):1/0)}return{data:{tolls:t},answer:n(0)}},python:`tolls = data["tolls"]
best = [tolls[0], tolls[0] + tolls[1]]
for i in range(2, len(tolls)):
    best.append(tolls[i] + min(best[-1], best[-2]))
answer = best[-1]`,javascript:`const t = data.tolls, best = [t[0], t[0]+t[1]];
for (let i=2; i<t.length; i++) best.push(t[i] + Math.min(best[i-1], best[i-2]));
const answer = best[best.length-1];`}),{id:"mosaic-reserve",title:"The Mosaic Reserve",concept:"0–1 knapsack",archetype:"resource allocation",adaptive:!0,variants:14,brief:"Salvage the most valuable mosaic fragments the cart can carry. data.pieces lists records with mass, value, x and y. Each fragment can be taken once. data.capacity is the weight limit.",objectives:["Speak the highest attainable total value.","Load fragments attaining that value without exceeding capacity.","Deliver them to the exit."],learningObjective:"Recover an optimal 0–1 knapsack selection and execute it in the world.",allowedMethods:[...x,"say"],starter:m(`data = hero.getData()
pieces = data["pieces"]
# Store both the best value and a selection for each capacity.`,`const data = hero.getData();
const pieces = data.pieces;
// Store both the best value and a selection for each capacity.`),hints:w("Choosing the highest value first can leave unusable space in the cart.","Track a best selection for each capacity and consider each fragment once.","hero.getData() provides pieces and capacity. hero.say(value) confirms the optimum and hero.moveXY(x,y) collects a chosen piece.","For each piece, scan capacities downward and improve the value and selected indices. Speak the best value, collect the chosen pieces, then exit.","Scanning capacities from high to low prevents the current fragment from appearing twice in the same selection.","A capacity entry compares skipping the new item against adding it to the previous best at capacity minus its mass. Keeping a fresh copy of the winning index list reconstructs an actual optimal delivery."),solutions:f(`data = hero.getData()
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
for (const i of best[cap][1]) hero.moveXY(pieces[i].x, pieces[i].y);`),world(e,a){const t=p(e,a,5,9),n=2*t+3,i=Array.from({length:n},(l,c)=>c>0&&c<n-1?".":"#"),r=Array.from({length:5},()=>Array(n).fill("#"));r[2]=i,r[2][n-2]="E";const s={map:[],start:[1,2],exit:[n-2,2],entities:[],data:{exit:{x:n-2,y:2},pieces:[]}};let o=[[0,0]];for(let l=0;l<t;l++){const c=2*l+2,d=e.pick([1,3]),u=e.int(1,7),v=e.int(2,15);r[d][c]=".";const k={x:c,y:d,mass:u,value:v};s.data.pieces.push(k),A(s,"shard",[c,d],"mosaic-"+l,{weight:u,value:v}),o=o.concat(o.map(([D,M])=>[D+u,M+v]))}s.map=r.map(l=>l.join("")),s.capacity=e.int(7,16),s.data.capacity=s.capacity;const h=Math.max(...o.filter(([l])=>l<=s.capacity).map(([,l])=>l));return{...s,goals:[j(h),{type:"cargo",count:h},y],budget:150}}},g({id:"toll-network",title:"Southbound Dispatch",concept:"Weighted shortest paths",archetype:"optimization",brief:"A direct road may cost more than several short roads. Find the cheapest toll from the depot to its destination.",fields:"roads[u] lists [neighbor, positiveToll] pairs. start and finish are depot ids.",focus:"Use Dijkstra’s settled distances on a positive-weight graph.",task:"Transmit the minimum possible toll.",strategy:"Settle the unsettled depot with the smallest known total, then try improving the totals of its neighbors.",outline:"Start with distance zero. Select the smallest unsettled distance, relax outgoing roads, and stop when finish is settled.",partial:"Relaxing a road compares distance[u] + toll against the old distance[v].",explanation:"Positive tolls ensure that no later detour through a farther unsettled depot can improve the cheapest unsettled distance. Each settlement is therefore final.",makeData(e,a){const t=L(e,a),n=new Map,i=t.map((o,h)=>o.map(l=>{const c=[Math.min(h,l),Math.max(h,l)].join(",");return n.has(c)||n.set(c,e.int(1,14)),[l,n.get(c)]})),r=e.int(0,i.length-1),s=(r+e.int(1,i.length-1))%i.length;return{data:{roads:i,start:r,finish:s},answer:B(i)[r][s]}},python:`roads = data["roads"]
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
const answer = dist[data.finish];`}),g({id:"lockworks",title:"The Lockworks",concept:"Topological processing",archetype:"puzzle",brief:"Every lock needs its listed predecessors open. Cyclic dependencies can leave part of the network permanently sealed.",fields:"requires[i] lists lock ids that must already be open before lock i can open. Count all locks that can eventually open.",focus:"Find the portion of a dependency graph that can be processed before cycles block progress.",task:"Transmit the number of openable locks.",strategy:"A lock is ready when its remaining prerequisite count reaches zero. Unlocking it can release other locks.",outline:"Queue locks with no prerequisites. Pop each ready lock, decrement its dependents, and count every lock that becomes ready.",partial:"Build an outgoing list from prerequisite to dependent when reading requires.",explanation:"A cycle always retains at least one unsatisfied prerequisite for its own locks. Other components can continue opening through the queue.",makeData(e,a){const t=p(e,a,6,12),n=e.shuffle(Array.from({length:t},(s,o)=>o)),i=Array.from({length:t},()=>[]);for(let s=1;s<t;s++)for(let o=0;o<s;o++)e.int(0,3)===0&&i[n[s]].push(n[o]);if(e.int(0,2)!==0){const s=n[1],o=n[e.int(2,t-1)];i[o].includes(s)||i[o].push(s),i[s].push(o)}const r=new Set;for(let s=0;s<t;s++)i.forEach((o,h)=>{o.every(l=>r.has(l))&&r.add(h)});return{data:{requires:i},answer:r.size}},python:`deps = data["requires"]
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
}`}),{id:"river-lanterns",title:"The River of Lanterns",concept:"Grid dynamic programming",archetype:"navigation",adaptive:!0,variants:14,brief:"The river moves only east or south. Count all such routes through the actual grid from (1,1) to the marked exit. Count paths through floor and the exit, and avoid # walls and ~ water.",objectives:["Speak the number of valid east/south crossings.","Cross the grid and reach the exit."],learningObjective:"Count grid paths from the counts of their predecessor cells.",allowedMethods:[...x,"getMap","say"],starter:m(`tiles = hero.getMap()
# Seed the start with one possible route.`,`const tiles = hero.getMap();
// Seed the start with one possible route.`),hints:w("Every valid route into a cell ends with an east step or a south step.","The two predecessor cells are directly west and directly north. Blocked cells contribute zero.","hero.getMap() returns row strings. hero.say(count) submits the count and hero.moveXY() crosses to the exit.","Seed start with one, sweep rows from top to bottom, and set each open cell to north plus west.","Avoid overwriting the start’s initial count inside the sweep.","East and south steps order the cells into a graph with no cycles. The two possible last steps partition all routes into disjoint groups, so their counts add."),solutions:f(`tiles = hero.getMap()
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
hero.say(counts[end.y][end.x]);`),world(e,a){const t=p(e,a,5,8),n=e.int(4,6),i=Array.from({length:n+2},(h,l)=>Array.from({length:t+2},(c,d)=>!d||!l||d>t||l>n?"#":e.int(0,3)===0?"~":"."));let r=1,s=1;i[s][r]=".";for(const h of e.shuffle([...Array(t-1).fill("E"),...Array(n-1).fill("S")]))h==="E"?r++:s++,i[s][r]=".";i[n][t]="E";function o(h,l){return i[l]?.[h]!=="E"&&i[l]?.[h]!=="."?0:h===t&&l===n?1:o(h+1,l)+o(h,l+1)}return{map:i.map(h=>h.join("")),start:[1,1],entities:[],data:{exit:{x:t,y:n}},goals:[j(o(1,1)),y],budget:90}}},{id:"last-road",title:"The Last Returning Road",concept:"A* and heuristics",archetype:"optimization",adaptive:!0,variants:14,review:!0,brief:"Audit A* on the actual maze using unit orthogonal steps and Manhattan distance. Favor the smallest (g+h, h, row, column) tuple. Count non-stale removals from the frontier including start and goal. Only queue a strict improvement to g. Transmit [shortest distance, expansions], then go home.",objectives:["Speak [distance, expansions] for the specified A* search.","Reach the final gate."],learningObjective:"Use an admissible heuristic and deterministic tie-breaking to measure search work.",allowedMethods:[...x,"say","getMap"],starter:m(`tiles = hero.getMap()
data = hero.getData()
# g is the distance traveled; h is Manhattan distance to the goal.`,`const tiles = hero.getMap(), data = hero.getData();
// g is the distance traveled; h is Manhattan distance to the goal.`),hints:w("Manhattan distance counts necessary horizontal and vertical moves while ignoring walls.","Remove the least (g+h, h, y, x) candidate each time. Ignore stale candidates with a superseded distance.","Read hero.getMap() to find walls and hero.getData() for start and exit. Submit the two counts together using hero.say().","Store the best known g per cell, pop the next candidate, count it, stop on goal, and insert only improved neighbors.","A neighbor reached with the same g is not an improvement. Include both the start and the goal in the expansion count.","The heuristic never overestimates an orthogonal path length. It guides the search toward the goal without sacrificing the shortest distance. Reproducible tie-breaking makes the measured work comparable across scripts."),solutions:f(`data = hero.getData()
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
hero.say([cost, expanded]);`),world(e,a){const t=R(e,a);t.data.start=C(t.start);const n=je(t.map,t.start,t.exit);if(n[0]!==N(t.map,t.start,t.exit).length-1)throw new Error("Heuristic disagrees with grid BFS.");return{...t,goals:[j(n),y],budget:90}}}];function F(e,a){const t=2*a+3,n=Array.from({length:7},()=>Array(t).fill("~"));for(let s=0;s<t;s++)n[3][s]=".";const i=Array.from({length:a},(s,o)=>{const h=2*o+2,l=e.int(0,1)?1:-1;return n[3+l][h]=".",n[3+2*l][h]=".",{x:h,y:3+2*l}}),r={x:t-1,y:3};return n[r.y][r.x]="E",{map:n.map(s=>s.join("")),start:[0,3],entities:[],data:{berths:i,exit:r},budget:110}}const O=["getData","moveXY","say"],z={adaptive:!0,variants:0},te="Read the tender’s exit from hero.getData(), then use hero.moveXY(x, y).",Se=[{...z,id:"wreck-lights",title:"The Wreck Lights",concept:"Filtering a live collection",archetype:"collection",brief:"An overnight swell scattered blue signal glass and brass tokens across the piers. The lighthouse keeper needs all the blue shards back at the tender.",objectives:["Recover every blue signal shard.","Return to the tender at the east end of the boardwalk."],learningObjective:"Filter visible items by type and visit the coordinates of each match.",allowedMethods:["findItems","moveXY","getData"],starter:m(`items = hero.findItems()
# Visit items whose type is "shard".`,`const items = hero.findItems();
// Visit items whose type is "shard".`),hints:w("The two kinds of salvage look different in the inspector.","Examine each visible object before deciding where to walk.","hero.findItems() gives each item a type, x and y. "+te,"For each item, walk to it when its type is shard. Then sail home.",'Inside your loop, compare item.type with "shard".',"Collecting the visible list before moving preserves the original search results. Each matching record supplies the coordinates for a pickup. The exit completes the delivery."),solutions:f(`for item in hero.findItems():
    if item.type == "shard":
        hero.moveXY(item.x, item.y)`,`for (const item of hero.findItems()) {
  if (item.type === "shard") hero.moveXY(item.x, item.y);
}`),world(e){const a=e.int(4,6),t=F(e,a),n=e.int(2,a-1),i=e.shuffle(Array.from({length:a},(r,s)=>s<n?"shard":"coin"));return t.entities=t.data.berths.map((r,s)=>({id:"salvage-"+s,type:i[s],...r})),{...t,goals:[S("shard",n),y]}}},{...z,id:"semaphore",title:"The Semaphore Wharf",concept:"Decoding runs",archetype:"puzzle",brief:"A fog bank has hidden the next harbor marker. Each pair in data.signals gives [direction, flashes]. A right flash moves the pointer one mast east and a left flash moves it west. The masts form a ring. Start at data.startIndex, transmit the final index, and light that mast.",learningObjective:"Accumulate signed runs and wrap an index around a circular list.",objectives:["Transmit the final mast index.","Light the indicated mast.","Return to the tender."],allowedMethods:O,starter:m(`chart = hero.getData()
index = chart["startIndex"]
# Read each run, then wrap around the mast ring.`,`const chart = hero.getData();
let index = chart.startIndex;
// Read each run, then wrap around the mast ring.`),hints:w("The pointer can return to the beginning of the ring.","Add right flashes and subtract left flashes. Keep the index between zero and the final mast.","Use hero.getData() for signals and berths, hero.say(index) for the report, and hero.moveXY() for the mast.","For each signal, update the index. Wrap it by the mast count. Report the result, visit that berth, then return.","In JavaScript, ((index % n) + n) % n also handles a negative index.","A run can cross mast zero more than once. Modular arithmetic keeps the pointer in range. After reporting the final index, visit its position in berths and head for the east exit."),solutions:f(`chart = hero.getData()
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
hero.moveXY(c.berths[index].x, c.berths[index].y);`),world(e){const a=e.int(4,6),t=F(e,a),n=e.int(0,a-1),i=Array.from({length:e.int(4,8)},()=>[e.int(0,1)?"right":"left",e.int(1,2*a)]),s=(i.reduce((o,[h,l])=>o+(h==="right"?l:-l),n)%a+a)%a;return Object.assign(t.data,{startIndex:n,signals:i}),t.entities=t.data.berths.map((o,h)=>({id:"mast-"+h,type:"beacon",...o})),{...t,goals:[j(s),{type:"activate",target:"mast-"+s},y]}}},{...z,id:"sounding-window",title:"A Window in the Tide",concept:"Sliding windows",archetype:"optimization",brief:"The mail boat needs three consecutive safe soundings. Read data.depths and data.draft. Transmit the earliest zero-based starting index whose three depths all meet or exceed the draft, then take the sailing order to the exit.",learningObjective:"Recognize the first complete window that satisfies a threshold.",objectives:["Speak the earliest three-sounding departure index.","Deliver the sailing order to the tender."],allowedMethods:O,starter:m(`chart = hero.getData()
# A single deep reading does not clear the boat for departure.`,`const chart = hero.getData();
// Check three soundings in a row.`),hints:w("A shallow sounding splits a run of safe readings.","Count consecutive safe readings, resetting the count whenever the depth is too small.","Read depths and draft using hero.getData(). Send the starting index with hero.say(). "+te,"Scan depths left to right. At the first safe run of length three, report the current index minus two.","If your third safe sounding is at index i, its window began at i - 2.","Stopping at the third safe sounding finds the earliest possible departure. Equality with the draft is safe. The harbor survey always includes at least one valid window."),solutions:f(`c = hero.getData()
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
}`),world(e){const a=F(e,3),t=e.int(3,7),n=e.numbers(e.int(9,15),1,9),i=e.int(0,n.length-3);n.splice(i,3,...e.numbers(3,t,10));const r=n.findIndex((s,o)=>o+2<n.length&&n.slice(o,o+3).every(h=>h>=t));return Object.assign(a.data,{depths:n,draft:t}),{...a,goals:[j(r),y]}}},{...z,id:"ballast-pair",title:"The Ballast Pair",concept:"Pair selection and tie breaking",archetype:"resource allocation",brief:"Only two ballast stones fit in the rescue skiff. Pick two different entries from data.weights whose sum equals data.target. Of all valid pairs i < j, choose the smallest i, then the smallest j. Transmit [i, j] and bring both stones to the tender.",objectives:["Transmit the two selected berth indices in order.","Recover the first chosen ballast stone.","Recover the second chosen ballast stone.","Reach the rescue tender."],learningObjective:"Find a constrained pair with deterministic tie breaking and use its indices to select real targets.",allowedMethods:O,starter:m(`d = hero.getData()
weights = d["weights"]
# Examine distinct pairs in index order.`,`const d = hero.getData(), weights = d.weights;
// Examine distinct pairs in index order.`),hints:w("Two stones with equal weight may occupy different berths.","Try indices i from left to right and start j immediately after i.","Read weights, target and berths from hero.getData(). Send a two-element list or array with hero.say().","Find the first matching pair, report both indices, visit both berths and finish at the tender.","A helper function can return [i, j] immediately after seeing weights[i] + weights[j] equal target.","Iterating i before j in increasing order visits pairs in the required tie-break order. Starting j at i+1 uses distinct stones. Visit the coordinates indexed by each member of the answer."),solutions:f(`def pair(weights, target):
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
for (const i of chosen) hero.moveXY(d.berths[i].x,d.berths[i].y);`),world(e){const a=e.int(4,7),t=F(e,a),n=e.numbers(a,1,9),i=e.shuffle(n.map((h,l)=>l)),r=n[i[0]]+n[i[1]],s=n.findIndex((h,l)=>n.slice(l+1).includes(r-h)),o=n.indexOf(r-n[s],s+1);return Object.assign(t.data,{weights:n,target:r}),t.entities=t.data.berths.map((h,l)=>({id:"ballast-"+l,type:"ore",...h})),{...t,goals:[j([s,o]),S("ballast-"+s),S("ballast-"+o),y]}}},{...z,id:"storm-chart",title:"The Last Pilot",concept:"Minimax dynamic programming",archetype:"optimization",brief:"The pilot’s chart lists columns of wave heights in data.waves, each with three lanes. Start in lane 1 of the first column and finish in lane 1 of the last. Each step advances one column and changes lane by at most one. Transmit the lowest possible maximum wave height on a route, then carry the chart to the tender.",objectives:["Transmit the smallest achievable peak wave height.","Deliver the completed storm chart."],learningObjective:"Propagate a minimax cost across a layered graph.",allowedMethods:O,starter:m(`chart = hero.getData()
waves = chart["waves"]
# Track the lowest peak that reaches each lane.`,`const chart = hero.getData(), waves = chart.waves;
// Track the lowest peak that reaches each lane.`),hints:w("A crossing is judged by its largest wave.","For a landing lane, examine all three possible predecessor lanes within one move.","Read data.waves using hero.getData(), report one number with hero.say(), then use hero.moveXY() to deliver it.","Initialize only middle lane 1. For each column, take the cheapest reachable predecessor peak and raise it to the wave height if necessary.","For lane j the new value is max(wave[j], min(allowed predecessor costs)). Build a fresh array for each column.","This minimax recurrence retains the best peak for every possible ending lane. Starting the outer lanes at infinity enforces the entry point. The middle cell of the last cost array gives the answer."),solutions:f(`waves = hero.getData()["waves"]
best = [float("inf"), waves[0][1], float("inf")]
for col in waves[1:]:
    best = [max(col[j], min(best[max(0, j-1):j+2])) for j in range(3)]
hero.say(best[1])`,`const waves = hero.getData().waves;
let best = [Infinity,waves[0][1],Infinity];
for (const col of waves.slice(1)) best = col.map((wave,j)=>Math.max(wave,Math.min(...best.slice(Math.max(0,j-1),j+2))));
hero.say(best[1]);`),world(e){const a=F(e,4),t=Array.from({length:e.int(5,8)},()=>e.numbers(3,1,12));function n(r){let s=new Set(t[0][1]<=r?[1]:[]);for(const o of t.slice(1))s=new Set(o.flatMap((h,l)=>h<=r&&[l-1,l,l+1].some(c=>s.has(c))?[l]:[]));return s.has(1)}a.data.waves=t;const i=Array.from({length:12},(r,s)=>s+1).find(n);return{...a,goals:[j(i),y]}}}],Re={catacombs:ye,frontier:ve,desert:be,citadel:ke,celestial:De,dominion:Ae,tidelight:Se},Me=["switches","timedEvents","entityTypes","inventory","capacity","towerCost","trapDamage","answerAttempts","parTicks","parLines"],P=new Map;for(const e of H)for(const[a,t]of(Re[e.id]??[]).entries()){const n=e.id+"-"+t.id;P.set(n,{...t,region:e.id,ordinal:a+1,key:n})}function G(e,a=0,t=0){const{key:n,region:i,ordinal:r}=e,s=ne([n,a,t].join("/")),o=e.world(new ie(s),a+t),h=n,l=a===0?h:h+"-field-"+String(a).padStart(2,"0"),c=Array.from(P.keys()),d=c.indexOf(h),u=H.find(T=>T.id===i),v=u.index,k=r===1&&u.branchAfter?u.branchAfter:c[d-1],D=a?[h]:k?[k]:[],M=e.learningObjective,E=a?"generated":"authored",b={};for(const T of Me)o[T]!==void 0&&(b[T]=o[T]);return ge({schemaVersion:1,id:l,anchorId:h,region:i,ordinal:r,variant:a,seed:s,origin:E,trial:t,title:e.title,chapter:e.title,brief:e.brief,concept:e.concept,learningObjective:M,tags:[e.concept,e.archetype,...e.review?["spaced review"]:[]],archetype:e.archetype,kind:a?a%4===0?"review":"practice":e.review?"review":"story",difficulty:u.optional?r+1:v+1,prerequisites:D,map:o.map,start:o.start,entities:o.entities,...b,data:o.data,goals:o.goals,objectives:o.objectives??e.objectives,budget:o.budget,allowedMethods:e.allowedMethods,allowedAPI:e.allowedMethods,starter:e.starter,solutions:e.solutions,hints:e.hints,hiddenTests:e.adaptive?["transfer-a","transfer-b"]:[],rewards:{xp:a?30+5*v:75+10*v,gold:a?8:18+2*v,gems:!a&&r===8?2:0}})}const oe=H.flatMap(e=>{const a=[...P.values()].filter(t=>t.region===e.id);return[...a.map(t=>G(t)),...a.flatMap(t=>Array.from({length:t.variants},(n,i)=>G(t,i+1)))]}),Ee=oe.filter(e=>e.origin==="authored"),ae=new Map(oe.map(e=>[e.id,e]));function Ce(e){const a=P.get(e.anchorId);if(!a?.adaptive)return[];const t=e.goals.filter(i=>i.type==="say").map(i=>JSON.stringify(i.value)),n=[];for(let i=1;n.length<2&&i<256;i++){const r=G(a,e.variant,i),s=r.goals.filter(o=>o.type==="say");!n.length&&t.some((o,h)=>o===JSON.stringify(s[h].value))||n.push(r)}if(n.length!==2)throw new Error("Unable to generate two transfer cases for "+e.id);return n}function qe(e){const a=[...e].filter(t=>ae.get(t)?.origin==="authored");return[3,8,16].map(t=>ae.get(a[a.length-t])).filter((t,n,i)=>t&&i.indexOf(t)===n)}export{Ee as A,oe as L,H as R,Ce as g,qe as s};
