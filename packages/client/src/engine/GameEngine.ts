import {
  Engine,
  Scene,
  ArcRotateCamera,
  HemisphericLight,
  Vector3,
  MeshBuilder,
  StandardMaterial,
  Color3,
} from "@babylonjs/core";

export class GameEngine {
  private engine: Engine;
  private scene: Scene;

  constructor(canvas: HTMLCanvasElement) {
    this.engine = new Engine(canvas, true);
    this.scene = new Scene(this.engine);
    this.setupScene();
    this.engine.runRenderLoop(() => this.scene.render());
    window.addEventListener("resize", () => this.engine.resize());
  }

  private setupScene() {
    // 相机
    const camera = new ArcRotateCamera("camera", -Math.PI / 2, Math.PI / 3, 10, Vector3.Zero(), this.scene);
    camera.attachControl(undefined, true);

    // 灯光
    new HemisphericLight("light", new Vector3(0, 1, 0), this.scene);

    // 地面
    const ground = MeshBuilder.CreateGround("ground", { width: 20, height: 20 }, this.scene);
    const groundMat = new StandardMaterial("groundMat", this.scene);
    groundMat.diffuseColor = new Color3(0.4, 0.8, 0.4);
    ground.material = groundMat;

    // 占位角色（球体）
    const pet1 = MeshBuilder.CreateSphere("pet1", { diameter: 1 }, this.scene);
    pet1.position = new Vector3(-3, 0.5, 0);
    const mat1 = new StandardMaterial("mat1", this.scene);
    mat1.diffuseColor = new Color3(0.2, 0.6, 1);
    pet1.material = mat1;

    const pet2 = MeshBuilder.CreateSphere("pet2", { diameter: 1 }, this.scene);
    pet2.position = new Vector3(3, 0.5, 0);
    const mat2 = new StandardMaterial("mat2", this.scene);
    mat2.diffuseColor = new Color3(1, 0.3, 0.3);
    pet2.material = mat2;
  }

  getScene() {
    return this.scene;
  }

  dispose() {
    this.engine.dispose();
  }
}
