// 1. Først opsætter vi vores library til at visualisere data, læs her og gør som det foreskrives: https://github.com/plotly/plotly.js


// 2. Lav en variabel (force1Values) der kan holde det data der, i sidste ende, skal visualiseres, nemlig kraftmålingerne fra EN af de seks kraftmålere på hjulet


// 3. Anvend fetch() til at hente leftAccelData.json og logge det


// 4. Forstå strukturen af data, se dette billede: https://prnt.sc/IJyHLKqIPd56


// 5. Vi skal nu have samlet alle kraftmålingerne i ET array - den data der lige nu ligger fordelt i objekterne i .value property. Vi kan anvende en kombination af .forEach() til at loope igennem objekterne og spread-operator (https://www.youtube.com/watch?v=RuDdltsfaVc) til at sammensætte dem

// 6. Inden vi kan visualisere data skal vi lige sørge for at vise data fra samme kraftMÅLER! Data kommer ikke til at give mening hvis vi sammenblander data fra alle sekls målere. Vi vil f.eks. kun vise data fra kraftmåler 1 (F1) - se på billede fra step 4. Hvis vi skulle hardcode ville vi altså have [-6966, -7394, -7423, -7481, -7251.....]. Anvend f.eks modulus-operator til det (https://www.youtube.com/watch?v=qUQM32MVFdw). Gem dette i force1Values

// 7. Til sidst skal vi anvende force1Values til at vise i grafen med plotly


let finalData = [];

fetch("./assets/js/leftForceData.json")
    .then(res => res.json())
    .then(data => {
        console.log(data)
        data.data.forEach(item => finalData = [...finalData, ...item.values])
        finalData = finalData.filter((_, index) => index % 6 == 0)


        Plotly.newPlot("result", /* JSON object */ {
            "data": [{ "y": finalData }]
        })
        console.log('finalData:', finalData)
    })
    .catch(err => console.log(err))


// TESTER = document.getElementById('result');
// Plotly.newPlot(TESTER, [
// {
//     x: [1, 4, 9, 16, 25],
//     y: [1, 2, 4, 8, 16]
// }
// ], {
//     margin: { t: 0 }
// });