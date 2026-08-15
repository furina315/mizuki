// 设备数据配置文件

export interface Device {
  name: string;
  image: string;
  specs: string;
  description: string;
  link: string;
}

// 设备类别类型，支持品牌和自定义类别
export type DeviceCategory = Record<string, Device[]> & {
  自定义?: Device[];
};

export const devicesData: DeviceCategory = {
  Xiaomi: [
    {
      name: "Xiaomi 17 Max",
      image: "/images/device/xiaomi17max.webp",
      specs: "Blue / 12G + 512G",
      description: "Flagship performance, Leica imaging, Xiaomi HyperOS 4.0.",
      link: "https://www.mi.com/prod/xiaomi-17-max",
    },
    {
      name: "Xiaomi Pad 6 Pro",
      image: "/images/device/xiaomipad6pro.webp",
      specs: "Blue / 12G + 256G",
      description: "Snapdragon 8+ Gen 1, Outstanding screen.",
      link: "https://www.mi.com/xiaomi-pad-6-pro",
    },
    {
      name: "Xiaomi Smart Band 10",
      image: "/images/device/xiaomismartband10.webp",
      specs: "Silver / HyperOS 3.0",
      description: "Outstanding battery life.",
      link: "https://www.mi.com/prod/xiaomi-smart-band-10",
    },
  ],
  OnePlus: [
    {
      name: "OnePlus Ace 2",
      image: "/images/device/oplusace2.webp",
      specs: "Black / 16G + 256G",
      description: "Snapdragon 8+ Gen 1, Performance Freedom.",
      link: "https://www.oneplus.com/cn/ace-2",
    },
  ],
  OPPO: [
    {
      name: "OPPO Enco Free3",
      image: "/images/device/oppoencofree3.webp",
      specs: "Green / LDAC",
      description: "Bamboo fiber diaphragm, Exceptional sound quality.",
      link: "https://www.oppo.com/cn/accessories/oppo-enco-free3/",
    },
  ],
};
