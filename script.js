function hexToHSL(hexColour) {

    const R = parseInt(hexColour.slice(1, 3), 16);
    const G = parseInt(hexColour.slice(3, 5), 16);
    const B = parseInt(hexColour.slice(5, 7), 16);

    const R_Binary = R / 255;
    const G_Binary = G / 255;
    const B_Binary = B / 255;

    console.log(R + ", " + G + ", " + B);

    const rgbBinary = [R_Binary, G_Binary, B_Binary];

    const max = Math.max(...rgbBinary);
    const min = Math.min(...rgbBinary);

    //HSL Calculation
    const change = max - min;

    let H = 0;
    //L Calculation
    let L = (max + min) / 2;

    let S = 0;

    let hueCalc = 0;

    if (change == 0) {
        H = 0;
        S = 0;
    }
    else {
        if (max == R_Binary) {
            hueCalc = (G_Binary - B_Binary) / change;
            if (hueCalc < 0) {
                hueCalc += 6;
            }
            H = 60 * hueCalc;
        }
        else if (max == G_Binary) {
            hueCalc = (B_Binary - R_Binary) / change;
            H = 60 * (hueCalc + 2);
        }
        else if (max == B_Binary) {
            hueCalc = (R_Binary - G_Binary) / change;
            H = 60 * (hueCalc + 4);
        }

        //S Calculation
        S = change / (1 - Math.abs(2 * L - 1));
    }

    //Convert to percentages
    S *= 100;
    L *= 100;

    return [H, S, L];
}

function calculateHarmonies(hexColour) {
    const HSL = hexToHSL(hexColour);

    const complementary = (HSL[0] + 180) % 360;
    const triadic1 = (HSL[0] + 120) % 360;
    const triadic2 = (HSL[0] + 240) % 360;

    const HSL_Comp = [complementary, HSL[1], HSL[2]];
    const HSL_Triad1 = [triadic1, HSL[1], HSL[2]];
    const HSL_Triad2 = [triadic2, HSL[1], HSL[2]];

    return {
        HSL, HSL_Comp, HSL_Triad1, HSL_Triad2
    };
}

function hslToCss(hexColour) {
    const hslObject = calculateHarmonies(hexColour);

    css_HSL = `hsl(${hslObject.HSL[0]},${hslObject.HSL[1]}%,${hslObject.HSL[2]}%)`;
    css_compHSL = `hsl(${hslObject.HSL_Comp[0]},${hslObject.HSL_Comp[1]}%,${hslObject.HSL_Comp[2]}%)`;
    css_triad1HSL = `hsl(${hslObject.HSL_Triad1[0]},${hslObject.HSL_Triad1[1]}%,${hslObject.HSL_Triad1[2]}%)`;
    css_triad2HSL = `hsl(${hslObject.HSL_Triad2[0]},${hslObject.HSL_Triad2[1]}%,${hslObject.HSL_Triad2[2]}%)`;

    return {
        css_HSL, css_compHSL, css_triad1HSL, css_triad2HSL
    };
}

const inputBox = document.getElementById("hex-input");
const findButton = document.getElementById("find-button");

const baseColour = document.getElementById("base");
const compColour = document.getElementById("c");
const t1Colour = document.getElementById("t1");
const t2Colour = document.getElementById("t2");

findButton.addEventListener("click", () => {
    const hexColour = inputBox.value;

    const allHslStrings = hslToCss(hexColour);
    
    const HSL = allHslStrings.css_HSL;
    const compHSL = allHslStrings.css_compHSL;
    const triad1HSL = allHslStrings.css_triad1HSL;
    const triad2HSL = allHslStrings.css_triad2HSL;

    baseColour.style.backgroundColor = HSL;
    compColour.style.backgroundColor = compHSL;
    t1Colour.style.backgroundColor = triad1HSL;
    t2Colour.style.backgroundColor = triad2HSL;

}



)