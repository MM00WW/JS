class MilkTea {
  static count = 0;
  constructor(size, sugar, ice) {
    this.size = size;
    this.sugar = sugar;
    this.ice = ice;
    MilkTea.count++;
  }
  static showCount() {
    console.log(`已经制作了${MilkTea.count}杯奶茶`);
  }

  make() {
    console.log(
      `制作一杯${this.size}的奶茶，糖分为${this.sugar}，冰块为${this.ice}`,
    );
  }
}
class bubbleTea extends MilkTea {
  constructor(size, sugar, ice, topping) {
    super(size, sugar, ice);
    this.topping = topping;
    //this._topping = topping;不会触发setter的校验：
    // _topping 和 topping 在 JS 里是两个完全不同的属性名。
    // 访问器只绑定了 topping 这一个名字，_topping 没有被绑定，所以读写它不会触发任何 get/set。
  }
  make() {
    super.make();
    console.log(this._topping ? "加珍珠" : "不加珍珠");
  }
  get topping() {
    return this._topping;
  }
  set topping(value) {
    if (typeof value !== "boolean") {
      throw new Error("topping必须是布尔值");
    }
    this._topping = value;
  }
}
const tea1 = new MilkTea("大杯", "无糖", "少冰");
const tea2 = new MilkTea("中杯", "半糖", "去冰");

const tea3 = new bubbleTea("小杯", "全糖", "正常冰", "珍珠");
tea1.make();
MilkTea.showCount();
const tea = new MilkTea("中杯");
console.log(tea.size); // 中杯 → 调 get size()
tea.size = "大杯"; // → 调 set size("大杯")
console.log(tea.size); // 大杯
