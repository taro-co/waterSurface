uniform float time;
varying vec2 vUv;
//varying vec3 vNormal;
//varying vec3 vPosition;
varying float vWave;

void main() {
    vUv = uv;

    float wave =
        sin(position.x * 6.0 + time) * 0.04 +
        sin(position.y * 7.0 + time * 1.1) * 0.03;

    vWave = wave;

    vec3 pos = position;
    pos.z += wave;


/*
    // wave effect
    float wave1 = sin(pos.x * 6.0 + time) * 0.05;
    float wave2 = sin(pos.y * 8.0 + time * 1.2) * 0.03;
    pos.z += wave1 + wave2;

    //微分で法線を作成
    float eps = 0.01;
    float dx = sin((pos.x + eps) * 6.0 + time) * 0.05 - sin((pos.x - eps) * 6.0 + time) * 0.05;
    float dy = sin((pos.y + eps) * 8.0 + time * 1.2) * 0.03 - sin((pos.y - eps) * 8.0 + time * 1.2) * 0.03;
    
    vec3 nomal = normalize(vec3(-dx, -dy, 1.0));
    vNormal = nomal;
    vPosition = pos;
*/
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}