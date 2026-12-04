const gallery = document.getElementById("gallery-btn");
const enggSpec = document.getElementById("enggSpec-btn");
const interMap = document.getElementById("interMap-btn");
const allcatg = document.getElementById("all-catg");
const skyscrap = document.getElementById("skyscrap");
const bridges = document.getElementById("bridges");
const dams = document.getElementById("dams");
const tunnels = document.getElementById("tunnels");
const megaliths = document.getElementById("megaliths");
const grid = document.getElementById("grid");
const blueprint = document.getElementById("blueprint");
const registry = document.getElementById("registry");
const card1 = document.getElementById("project-cards1");
const card2 = document.getElementById("project-cards2");
const card3 = document.getElementById("project-cards3");
const card4 = document.getElementById("project-cards4");
const card5 = document.getElementById("project-cards5");
const card6 = document.getElementById("project-cards6");
const projectcontainer = document.getElementById("project-container");
const projcomts = document.getElementById("projcomts");
const projcomts2 = document.getElementById("projcomts2");
const projcomts3 = document.getElementById("projcomts3");
const projcomts4 = document.getElementById("projcomts4");
const projcomts5 = document.getElementById("projcomts5");
const projcomts6 = document.getElementById("projcomts6");
const inspctcard1 = document.getElementById("inspctcard1");
const inspctcard2 = document.getElementById("inspctcard2");
const inspctcard3 = document.getElementById("inspctcard3");
const inspctcard4 = document.getElementById("inspctcard4");
const inspctcard5 = document.getElementById("inspctcard5");
const inspctcard6 = document.getElementById("inspctcard6");
const adtnlbtns = document.getElementById("adtnl-btns");
const adtnlbtns2 = document.getElementById("adtnl-btns2");
const adtnlbtns3 = document.getElementById("adtnl-btns3");
const adtnlbtns4 = document.getElementById("adtnl-btns4");
const adtnlbtns5 = document.getElementById("adtnl-btns5");
const adtnlbtns6 = document.getElementById("adtnl-btns6");
const constdtls = document.getElementById("constdtls");
const constdtls2 = document.getElementById("constdtls2");
const constdtls3 = document.getElementById("constdtls3");
const constdtls4 = document.getElementById("constdtls4");
const constdtls5 = document.getElementById("constdtls5");
const constdtls6 = document.getElementById("constdtls6");
const imgbox1 = document.getElementById("imgbox1");
const imgbox2 = document.getElementById("imgbox2");
const imgbox3 = document.getElementById("imgbox3");
const imgbox4 = document.getElementById("imgbox4");
const imgbox5 = document.getElementById("imgbox5");
const imgbox6 = document.getElementById("imgbox6");
const hovertxt = document.getElementById("hovertxt");
const hovertxt2 = document.getElementById("hovertxt2");
const hovertxt3 = document.getElementById("hovertxt3");
const hovertxt4 = document.getElementById("hovertxt4");
const hovertxt5 = document.getElementById("hovertxt5");
const hovertxt6 = document.getElementById("hovertxt6");
const latlong = document.getElementById("latlong");
const latlong2 = document.getElementById("latlong2");
const latlong3 = document.getElementById("latlong3");
const latlong4 = document.getElementById("latlong4");
const latlong5 = document.getElementById("latlong5");
const latlong6 = document.getElementById("latlong6");
const projdtls = document.getElementById("projdtls");
const projdtls2 = document.getElementById("projdtls2");
const projdtls3 = document.getElementById("projdtls3");
const projdtls4 = document.getElementById("projdtls4");
const projdtls5 = document.getElementById("projdtls5");
const projdtls6 = document.getElementById("projdtls6");
const steelbox2 = document.getElementById("steelbox2");
const steelbox3 = document.getElementById("steelbox3");
const steelbox4 = document.getElementById("steelbox4");
const steelbox5 = document.getElementById("steelbox5");
const steelbox6 = document.getElementById("steelbox6");


function clickbtn (){
    gallery.addEventListener('click', function(){
        gallery.style.backgroundColor = '#2356eb';
        enggSpec.style.background = 'none';
        interMap.style.background = 'none';
    });

    enggSpec.addEventListener('click', function(){
        enggSpec.style.backgroundColor = '#2356eb';
        gallery.style.background = 'none';
        interMap.style.background = 'none';
    });

    interMap.addEventListener('click', function(){
        enggSpec.style.background = 'none';
        gallery.style.background = 'none';
        interMap.style.backgroundColor = '#2356eb';
    });
    
};

clickbtn();

function filtergrid () {

/* function rules

1. Skyscrapers - Burj Khalifa
2. Bridges - Millau , Akashi
3. Dam - Gorges
4. Tunnels - Gothard
5. Palm Jumeirah

*/

    allcatg.addEventListener('click', function(){
        allcatg.style.backgroundColor = '#2356eb';
        allcatg.style.color = '#F8FAFC';
        skyscrap.style.backgroundColor = '#141A2C';
        skyscrap.style.color = '#C3C6D5';
        bridges.style.backgroundColor = '#141A2C';
        bridges.style.color = '#C3C6D5';
        dams.style.backgroundColor = '#141A2C';
        dams.style.color = '#C3C6D5';
        tunnels.style.backgroundColor = '#141A2C';
        tunnels.style.color = '#C3C6D5';
        megaliths.style.backgroundColor = '#141A2C';
        megaliths.style.color = '#C3C6D5';
        card1.style.display = 'block';
        card2.style.display = 'block';
        card3.style.display = 'block';
        card4.style.display = 'block';
        card5.style.display = 'block';
        card6.style.display = 'block';
    });

    skyscrap.addEventListener('click', function(){
        allcatg.style.backgroundColor = '#141A2C';
        allcatg.style.color = '#C3C6D5';
        skyscrap.style.backgroundColor = '#2356eb';
        skyscrap.style.color = '#F8FAFC';
        bridges.style.backgroundColor = '#141A2C';
        bridges.style.color = '#C3C6D5';
        dams.style.backgroundColor = '#141A2C';
        dams.style.color = '#C3C6D5';
        tunnels.style.backgroundColor = '#141A2C';
        tunnels.style.color = '#C3C6D5';
        megaliths.style.backgroundColor = '#141A2C';
        megaliths.style.color = '#C3C6D5';
        card1.style.display = 'none';
        card2.style.display = 'block';
        card3.style.display = 'none';
        card4.style.display = 'none';
        card5.style.display = 'none';
        card6.style.display = 'none';
    });

    bridges.addEventListener('click', function(){
        allcatg.style.backgroundColor = '#141A2C';
        allcatg.style.color = '#C3C6D5';
        skyscrap.style.backgroundColor = '#141A2C';
        skyscrap.style.color = '#C3C6D5';
        bridges.style.backgroundColor = '#2356eb';
        bridges.style.color = '#F8FAFC';
        dams.style.backgroundColor = '#141A2C';
        dams.style.color = '#C3C6D5';
        tunnels.style.backgroundColor = '#141A2C';
        tunnels.style.color = '#C3C6D5';
        megaliths.style.backgroundColor = '#141A2C';
        megaliths.style.color = '#C3C6D5';
        card1.style.display = 'block';
        card2.style.display = 'none';
        card3.style.display = 'none';
        card4.style.display = 'none';
        card5.style.display = 'block';
        card6.style.display = 'none';
    });

    dams.addEventListener('click', function(){
        allcatg.style.backgroundColor = '#141A2C';
        allcatg.style.color = '#C3C6D5';
        skyscrap.style.backgroundColor = '#141A2C';
        skyscrap.style.color = '#C3C6D5';
        bridges.style.backgroundColor = '#141A2C';
        bridges.style.color = '#C3C6D5';
        dams.style.backgroundColor = '#2356eb';
        dams.style.color = '#F8FAFC';
        tunnels.style.backgroundColor = '#141A2C';
        tunnels.style.color = '#C3C6D5';
        megaliths.style.backgroundColor = '#141A2C';
        megaliths.style.color = '#C3C6D5';
        card1.style.display = 'none';
        card2.style.display = 'none';
        card3.style.display = 'none';
        card4.style.display = 'block';
        card5.style.display = 'none';
        card6.style.display = 'none';
    });

    tunnels.addEventListener('click', function(){
        allcatg.style.backgroundColor = '#141A2C';
        allcatg.style.color = '#C3C6D5';
        skyscrap.style.backgroundColor = '#141A2C';
        skyscrap.style.color = '#C3C6D5';
        bridges.style.backgroundColor = '#141A2C';
        bridges.style.color = '#C3C6D5';
        dams.style.backgroundColor = '#141A2C';
        dams.style.color = '#C3C6D5';
        tunnels.style.backgroundColor = '#2356eb';
        tunnels.style.color = '#F8FAFC';
        megaliths.style.backgroundColor = '#141A2C';
        megaliths.style.color = '#C3C6D5';
        card1.style.display = 'none';
        card2.style.display = 'none';
        card3.style.display = 'block';
        card4.style.display = 'none';
        card5.style.display = 'none';
        card6.style.display = 'none';
    });


    megaliths.addEventListener('click', function(){
        allcatg.style.backgroundColor = '#141A2C';
        allcatg.style.color = '#C3C6D5';
        skyscrap.style.backgroundColor = '#141A2C';
        skyscrap.style.color = '#C3C6D5';
        bridges.style.backgroundColor = '#141A2C';
        bridges.style.color = '#C3C6D5';
        dams.style.backgroundColor = '#141A2C';
        dams.style.color = '#C3C6D5';
        tunnels.style.backgroundColor = '#141A2C';
        tunnels.style.color = '#C3C6D5';
        megaliths.style.backgroundColor = '#2356eb';
        megaliths.style.color = '#F8FAFC';
        card1.style.display = 'none';
        card2.style.display = 'none';
        card3.style.display = 'none';
        card4.style.display = 'none';
        card5.style.display = 'none';
        card6.style.display = 'block';
    });
};

filtergrid();


/* 

.project-container{
    display: grid;
    justify-content: center;
    grid-template-columns: 10% 10% 10%;
    grid-template-rows: 10% 10%;
    height: 110vh;
    width: 83%;
    row-gap: 520px;
    column-gap: 340px;
    transition: width 0.4s ease-in-out, background-color 0.6s ease 0.1s;

}

.project-cards{
    display: block;
    overflow: hidden;
    position: relative;
    height: 600px;
    width: 450px;
    background-color: #141A2C;
    border-radius: 10px;
    cursor: pointer;
    transition: all 300ms ease;
    transition: width 0.4s ease-in-out, background-color 0.6s ease 0.1s;
}

.constdtls{
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    width: 85%;
    margin-left: 5%;
    align-self: center;
}

.constdlts2{
    display: flex;
    flex-direction: column;
    justify-content: left;
    width: 30%;
    margin-left: 5%;
}

*/

function layoutbuttons () {
    grid.addEventListener('click', function(){
        grid.style.backgroundColor = '#2356eb';
        blueprint.style.background = 'none';
        registry.style.background = 'none';
        projectcontainer.style.gridTemplateColumns = '10% 10% 10%';
        projectcontainer.style.gridTemplateRows = '10% 10%';
        projectcontainer.style.width = '83%';
        projectcontainer.style.justifyContent = 'center'
        projectcontainer.style.columnGap = '340px';
        projectcontainer.style.rowGap = '520px';
        card1.style.width = '450px';
        card1.style.display = 'flex';
        card1.style.flexDirection = 'column';
        card1.style.justifyContent = 'space-around';
        card2.style.width = '450px';
        card3.style.width = '450px';
        card4.style.width = '450px';
        card5.style.width = '450px';
        card6.style.width = '450px';
        card1.style.height = '600px';
        card2.style.height = '600px';
        card3.style.height = '600px';
        card4.style.height = '600px';
        card5.style.height = '600px';
        card6.style.height = '600px';
        imgbox1.style.height = '50%';
        imgbox2.style.height = '50%';
        imgbox3.style.height = '50%';
        imgbox4.style.height = '50%';
        imgbox5.style.height = '50%';
        imgbox6.style.height = '50%';
        projdtls.style.marginTop = '';
        projdtls2.style.marginTop = '';
        projdtls3.style.marginTop = '';
        projdtls4.style.marginTop = '';
        projdtls5.style.marginTop = '';
        projdtls6.style.marginTop = '';
        constdtls.style.marginTop = '';
        latlong.style.top = '275px';
        latlong2.style.top = '275px';
        latlong3.style.top = '275px';
        latlong4.style.top = '275px';
        latlong5.style.top = '275px';
        latlong6.style.top = '275px';
        hovertxt.style.top = '270px';
        hovertxt2.style.top = '270px';
        hovertxt3.style.top = '270px';
        hovertxt4.style.top = '270px';
        hovertxt5.style.top = '270px';
        hovertxt6.style.top = '270px';
        projcomts.innerText = `The tallest cable-stayed vehicular bridge mast in
                                existence. Conceived by structural engineer Michel...`;
        projcomts2.innerText = `The undisputed apex of human vertical construction.
                                Designed by SOM with a Y-shaped buttressed core layout...`;
        projcomts3.innerText = `The deepest and longest transit corridor pierced through
                                solid granite beneath the Alpine spine, cutting trans-...`;
        projcomts4.innerText = `The most massive hydroelectric gravity structure ever cast
                                in concrete, generating 22,500 megawatts of clean grid...`;
        projcomts5.innerText = `Renowned for seismic resilience, surviving the 1995 Kobe
                                earthquake during construction. Features tuned mass...`;
        projcomts6.innerText = `A monumental civil reclamation endeavor. Constructed
                                without artificial concrete retainers, solely utilizing vibro-...`;
        inspctcard1.style.width = '300px';
        inspctcard2.style.width = '300px';
        inspctcard3.style.width = '300px';
        inspctcard4.style.width = '300px';
        inspctcard5.style.width = '300px';
        inspctcard6.style.width = '300px';
        adtnlbtns.style.width = '90%';
        constdtls.style.width = '85%';
    });

    blueprint.addEventListener('click', function(){
        grid.style.background = 'none';
        blueprint.style.backgroundColor = '#2356eb';
        registry.style.background = 'none';
        projectcontainer.style.gridTemplateColumns = '10% 10%';
        projectcontainer.style.gridTemplateRows = '10% 10% 10%';
        projectcontainer.style.width = '75%';
        projectcontainer.style.justifyContent = 'center'
        projectcontainer.style.columnGap = '500px';
        card1.style.width = '600px';
        card2.style.width = '600px';
        card3.style.width = '600px';
        card4.style.width = '600px';
        card5.style.width = '600px';
        card6.style.width = '600px';
        projcomts.innerText = `The tallest cable-stayed vehicular bridge mast in existence. Conceived by structural 
                               engineer Michel Virlogeux and architect Norman Foster, soaring higher than the Eiffel Tower...`;
        projcomts2.innerText = `The undisputed apex of human vertical construction. Designed by SOM with a Y-shaped
                                buttressed core layout to deflect vortex shedding at extreme atmospheric elevations.`;
        projcomts3.innerText = `The deepest and longest transit corridor pierced through solid granite beneath the Alpine
                                spine, cutting trans-European transit times and bypassing extreme mountain passes.`;
        projcomts4.innerText = `The most massive hydroelectric gravity structure ever cast in concrete, generating 22,500
                                megawatts of clean grid capacity while taming Yangtze flood hydro-dynamics.`;
        projcomts5.innerText = `Renowned for seismic resilience, surviving the 1995 Kobe earthquake during construction.
                                Features tuned mass dampers within twin 283m steel towers to counteract typhoons.`;
        projcomts6.innerText = `A monumental civil reclamation endeavor. Constructed without artificial concrete retainers,
                                solely utilizing vibro-compacted marine sand and 7 million tonnes of mountain rock armor.`;
        inspctcard1.style.width = '450px';
        inspctcard2.style.width = '450px';
        inspctcard3.style.width = '450px';
        inspctcard4.style.width = '450px';
        inspctcard5.style.width = '450px';
        inspctcard6.style.width = '450px';
        constdtls.style.width = '63%';
    });

    registry.addEventListener('click', function(){
        grid.style.background = 'none';
        blueprint.style.background = 'none';
        registry.style.backgroundColor = '#2356eb';
        projectcontainer.style.gridTemplateColumns = '10%'
        projectcontainer.style.gridTemplateRows = '10% 10% 10% 10% 10% 10%';
        projectcontainer.style.width = '27%';
        projectcontainer.style.rowGap = '820px';
        latlong.style.top = '650px';
        latlong2.style.top = '650px';
        latlong3.style.top = '650px';
        latlong4.style.top = '650px';
        latlong5.style.top = '650px';
        latlong6.style.top = '650px';
        hovertxt.style.top = '645px';
        hovertxt2.style.top = '645px';
        hovertxt3.style.top = '645px';
        hovertxt4.style.top = '645px';
        hovertxt5.style.top = '645px';
        hovertxt6.style.top = '645px';
        imgbox1.style.height = '75%';
        imgbox2.style.height = '75%';
        imgbox3.style.height = '75%';
        imgbox4.style.height = '75%';
        imgbox5.style.height = '75%';
        imgbox6.style.height = '75%';
        card1.style.width = '1300px'
        card1.style.height = '900px' 
        card2.style.width = '1300px'
        card2.style.height = '900px' 
        card3.style.width = '1300px'
        card3.style.height = '900px' 
        card4.style.width = '1300px'
        card4.style.height = '900px' 
        card5.style.width = '1300px'
        card5.style.height = '900px' 
        card6.style.width = '1300px'
        card6.style.height = '900px' 
        projcomts.innerText = `The tallest cable-stayed vehicular bridge mast in existence. Conceived by structural engineer Michel Virlogeux and architect Norman Foster, soaring higher than the Eiffel Tower above the Tarn Valley.`;
        projcomts2.innerText = `The undisputed apex of human vertical construction. Designed by SOM with a Y-shaped buttressed core layout to deflect vortex shedding at extreme atmospheric elevations.`;
        projcomts3.innerText = `The deepest and longest transit corridor pierced through solid granite beneath the Alpine spine, cutting trans-European transit times and bypassing extreme mountain passes.`;
        projcomts4.innerText = `The most massive hydroelectric gravity structure ever cast in concrete, generating 22,500 megawatts of clean grid capacity while taming Yangtze flood hydro-dynamics.`;
        projcomts5.innerText = `Renowned for seismic resilience, surviving the 1995 Kobe earthquake during construction. Features tuned mass dampers within twin 283m steel towers to counteract typhoons.`;
        projcomts6.innerText = `A monumental civil reclamation endeavor. Constructed without artificial concrete retainers, solely utilizing vibro-compacted marine sand and 7 million tonnes of mountain rock armor.`;
        projdtls.style.marginTop = '-30px';
        projdtls2.style.marginTop = '-30px';
        projdtls3.style.marginTop = '-30px';
        projdtls4.style.marginTop = '-30px';
        projdtls5.style.marginTop = '-30px';
        projdtls6.style.marginTop = '-30px';
        constdtls.style.marginTop = '-20px';
        constdtls.style.width = '29%';
        constdtls.style.justifyContent = 'left';
        constdtls2.style.marginTop = '-20px';
        constdtls2.style.flexDirection = 'row';
        constdtls2.style.alignItems = 'center';
        constdtls2.style.width = '35%';
        constdtls3.style.marginTop = '-20px';
        constdtls3.style.flexDirection = 'row';
        constdtls3.style.alignItems = 'center';
        constdtls3.style.width = '33%';
        constdtls4.style.marginTop = '-20px';
        constdtls4.style.flexDirection = 'row';
        constdtls4.style.alignItems = 'center';
        constdtls4.style.width = '32%';
        constdtls5.style.marginTop = '-20px';
        constdtls5.style.flexDirection = 'row';
        constdtls5.style.alignItems = 'center';
        constdtls5.style.width = '33%';
        constdtls6.style.marginTop = '-20px';
        constdtls6.style.flexDirection = 'row';
        constdtls6.style.alignItems = 'center';
        constdtls6.style.width = '42%';
        steelbox2.style.marginLeft = '1px';
        steelbox2.style.marginBottom = '10px';
        steelbox3.style.marginLeft = '1px';
        steelbox3.style.marginBottom = '10px';
        steelbox4.style.marginLeft = '1px';
        steelbox4.style.marginBottom = '10px';
        steelbox5.style.marginLeft = '1px';
        steelbox5.style.marginBottom = '10px';
        steelbox6.style.marginLeft = '1px';
        steelbox6.style.marginBottom = '10px';
        adtnlbtns.style.marginTop = '0px';
        adtnlbtns2.style.marginTop = '0px';
        adtnlbtns3.style.marginTop = '0px';
        adtnlbtns4.style.marginTop = '0px';
        adtnlbtns5.style.marginTop = '0px';
        adtnlbtns6.style.marginTop = '0px';
        inspctcard1.style.width = '93%';
        inspctcard2.style.width = '93%';
        inspctcard3.style.width = '93%';
        inspctcard4.style.width = '93%';
        inspctcard5.style.width = '93%';
        inspctcard6.style.width = '93%';
    });
};

layoutbuttons();