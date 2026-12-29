// The first screen's 3D comes first: scenes further down wait for it, so they never slow it or hold up its percentage.
let done;
export const firstSceneReady = new Promise((resolve) => { done = resolve; });
export const firstSceneDone = () => done();
// WebGL off, or the download failed: the rest must not wait for ever.
if (typeof window !== 'undefined') setTimeout(firstSceneDone, 8000);
