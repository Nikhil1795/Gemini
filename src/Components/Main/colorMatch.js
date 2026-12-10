import convert from "color-convert";
import deltaE from "delta-e";

function hexToLab(hex) {
    const bigint = parseInt(hex.replace("#", ""), 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    const [L, A, B] = convert.rgb.lab.raw(r, g, b);
    return { L, A, B };
}

// Finds the closest color across all groups using CIE Lab + Delta-E 2000,
// which tracks human color perception far better than raw RGB distance.
export function findNearestColor(inputHex, colorGroupsData) {
    const labInput = hexToLab(inputHex);

    let nearestColor = null;
    let nearestGroup = null;
    let smallestDeltaE = Infinity;

    colorGroupsData.forEach(group => {
        group.colors.forEach(color => {
            const labColor = hexToLab(color["color-hex"]);
            const diff = deltaE.getDeltaE00(labInput, labColor);
            if (diff < smallestDeltaE) {
                smallestDeltaE = diff;
                nearestColor = color;
                nearestGroup = group;
            }
        });
    });

    return { nearestColor, nearestGroup, deltaE: smallestDeltaE };
}
