export const BlurShader = {
    uniforms: { "tDiffuse": { value: null }, "strength": { value: 0.0 } },
    vertexShader: `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: `
        uniform sampler2D tDiffuse; uniform float strength; varying vec2 vUv;
        void main() {
            vec4 color = vec4(0.0);
            float blur = strength * 0.005;
            for(float x = -1.0; x <= 1.0; x++) {
                for(float y = -1.0; y <= 1.0; y++) {
                    color += texture2D(tDiffuse, vUv + vec2(x * blur, y * blur));
                }
            }
            gl_FragColor = color / 9.0;
        }
    `
};