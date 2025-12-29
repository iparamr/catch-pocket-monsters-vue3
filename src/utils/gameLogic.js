// 1 in 3 chance to fail (true = fail)
export function didThrowFail(rng = Math.random) {
    return Math.floor(rng() * 3) === 0;
}

export function shouldRunAway(failureCount) {
    return failureCount >= 2;
}

export function randomGen1Id(rng = Math.random) {
    return Math.floor(rng() * 151) + 1;
}
