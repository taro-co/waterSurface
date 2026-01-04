precision highp float;

uniform float time;
uniform float monochrome;
varying vec2 vUv;
varying float vWave;
//varying vec3 vNormal;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float softNoise(vec2 p) {
    return sin(p.x * 1.5) * sin(p.y * 1.3);
}

float caustics(vec2 uv) {
    float c = 0.0;
    c += sin((uv.x + time * 0.1) * 20.0);
    c += sin((uv.y + time * 0.15) * 25.0);
    c += sin((uv.x + uv.y + time * 0.2) * 15.0);
    return c;
}

float tone(float x) {
    return 1.0 - exp(-x * 1.6);
}

void main() {
    //速度UV
    vec2 flowUv = vUv;
    float flowSpeed = 0.75 + sin(time * 0.2) * 0.05;
    flowUv.x += time * 0.03 * flowSpeed;
    flowUv.y += sin(vUv.x * 4.0 + time * flowSpeed) * 0.02;
    flowUv += vec2(
        sin(flowUv.y * 6.0 + time * 0.8),
        sin(flowUv.x * 5.0 + time * 0.6)
    ) * 0.015;


    float c = abs(caustics(flowUv));
    //c = abs(c);
    c = sqrt(c); //細線
    // 揺れの強いところほど白く
    c *= 1.0 + abs(vWave) * 10.0;
    //白泉 揺れ
    float thickness = mix(
        0.55,
        0.75,
        hash(vUv * 8.0 + sin(time))
    );
    //上部歪み補正
    float surface = smoothstep(0.6, 1.0, vUv.y);
    flowUv += surface * vec2(
        sin(time * 0.8 + vUv.x * 6.0),
        sin(time * 1.1 + vUv.y * 5.0)
    ) * 0.02;
    //最低明度（環境光）
    //float ambient = 0.15;

    //しきい値 = 線マスク
    float w = fwidth(c) * 1.5;
    float line = smoothstep(thickness - w, thickness + w, c);
    line = 1.0 - line;
    line = tone(line);
    line *= 0.85;

    //角付き防止
    float grain = hash(flowUv * 200.0 + time) * 0.04;
    line += grain;

    //水底
    vec3 waterColor = vec3(0.55, 0.75, 0.78);
    waterColor = mix(waterColor, vec3(0.2, 0.4, 0.6), 0.25);

    float depth = smoothstep(0.0, 1.0, vUv.y);
    waterColor = mix(waterColor * 1.05, waterColor * 0.85, depth);
    //水底ノイズ
    float bottomNoise = softNoise(flowUv * 2.0 + time * 0.05);
    waterColor += bottomNoise * 0.03;

    //白い線(トーンカーブ)
    vec3 lightColor = vec3(0.9);

    vec3 color = mix(waterColor, lightColor, line);
    color = clamp(color, 0.0, 0.95);
    //減衰(変だったら消す)
    float depthFade = smoothstep(0.0, 1.0, vUv.y);
    color = mix(color, color * vec3(0.85, 0.92, 1.0), depthFade);

    // 黒落ち防止
    color = max(color, vec3(0.05));

    //モノクロ切り替え
    /*if (monochrome > 0.5) {
        float g = dot(color, vec3(0.299, 0.587, 0.114));
        color = vec3(g);
    }*/

    gl_FragColor = vec4(color, 1.0);
}
/*
    //日光
    vec3 lightDir = normalize(vec3(0.2, 0.3, 1.0));

    //明るさ = 面の向き
    float light = dot(normalize(vNormal), lightDir);

    //Contrust
    light = smoothstep(0.0, 1.0, light);

    //Color
    //vec3 color = vec3(light);
*/
    

