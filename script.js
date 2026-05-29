let time = 0;
let interval;

function gcd(a,b){
    return b===0 ? a : gcd(b,a%b);
}

function lcm2(a,b){
    return (a*b)/gcd(a,b);
}

function values(){
    return{
        a:Number(document.getElementById("a").value),
        b:Number(document.getElementById("b").value),
        c:Number(document.getElementById("c").value)
    };
}

function calculateLCM(){
    const {a,b,c}=values();
    return lcm2(lcm2(a,b),c);
}

function renderSystems(){

    const {a,b,c}=values();

    const systems=[
        {name:"SYSTEM A",value:a},
        {name:"SYSTEM B",value:b},
        {name:"SYSTEM C",value:c}
    ];

    const container=document.getElementById("systems");

    container.innerHTML=systems.map((s,i)=>`
    <div style="margin-top:20px;">
        <div>${s.name} (${s.value}s)</div>

        <div class="progress-container">
            <div class="progress-bar" id="bar${i}"></div>
            <div class="progress-text" id="text${i}"></div>
        </div>
    </div>
    `).join("");

    updateDisplay();
}

function updateDisplay(){

    const {a,b,c}=values();

    const cycles=[a,b,c];

    document.getElementById("timeDisplay").innerText=`${time}s`;

    cycles.forEach((cycle,i)=>{

        const progress=((time%cycle)/cycle)*100;

        const synced=time!==0 && time%cycle===0;

        document.getElementById(`bar${i}`).style.width=
            progress+"%";

        document.getElementById(`bar${i}`).className=
            synced
            ? "progress-bar success"
            : "progress-bar";

        document.getElementById(`text${i}`).innerText=
            synced
            ? "SYNCED"
            : Math.floor(progress)+"%";
    });

    const lcm=calculateLCM();

    document.getElementById("lcmResult").innerHTML=
        `<h1>${lcm} seconds</h1>`;

    const allSynced=
        time!==0 &&
        time%a===0 &&
        time%b===0 &&
        time%c===0;

    document.getElementById("syncStatus").innerHTML=
        allSynced
        ? "✅ Triple synchronization achieved"
        : "⏳ Waiting for synchronization";

    const banner=document.getElementById("banner");

    if(allSynced){
        banner.style.display="block";
        banner.innerText=
            `ALL SYSTEMS SYNCHRONIZED AT ${lcm} SECONDS`;
    }
    else{
        banner.style.display="none";
    }
}

function startSimulation(){

    resetSimulation();

    const lcm=calculateLCM();

    interval=setInterval(()=>{

        if(time>=lcm){
            clearInterval(interval);
            return;
        }

        time++;
        updateDisplay();

    },120);
}

function resetSimulation(){

    clearInterval(interval);

    time=0;

    updateDisplay();
}

renderSystems();

document.querySelectorAll("input").forEach(input=>{
    input.addEventListener("input",renderSystems);
});