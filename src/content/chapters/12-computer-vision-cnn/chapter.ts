import type { ChapterInput } from "@/lib/schemas";

export const chapter12: ChapterInput = {
  "id": "ch12",
  "slug": "computer-vision-cnn",
  "number": 12,
  "partId": "part-2",
  "title": "Konvolyusiya şəbəkələri ilə kompüter görməsi",
  "description": "Konvolyusiya və pooling qatları, CNN arxitekturalarının təkamülü (LeNet-dən ConvNeXt-ə), öncədən öyrədilmiş modellər, təsnifat və lokalizasiya, obyekt aşkarlanması (IoU, NMS, YOLO) və semantik seqmentasiya (FCN, U-Net).",
  "estimatedDuration": 300,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 12,
    "originalTitle": "Deep Computer Vision Using Convolutional Neural Networks"
  },
  "tags": [
    "CNN",
    "ResNet",
    "object detection",
    "segmentation"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch11"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch12.obj.conv",
      "text": "Konvolyusiya və pooling qatlarının işini, formalarını və parametr sayını hesablamaq",
      "level": "apply"
    },
    {
      "id": "ch12.obj.arch",
      "text": "Əsas CNN arxitekturalarının ideyalarını (qalıq bağlantıları, depthwise konvolyusiya, SE) izah etmək",
      "level": "understand"
    },
    {
      "id": "ch12.obj.build",
      "text": "PyTorch-da CNN qurmaq, öyrətmək və öncədən öyrədilmiş modellərdən istifadə etmək",
      "level": "apply"
    },
    {
      "id": "ch12.obj.tasks",
      "text": "Təsnifat, lokalizasiya, aşkarlama və seqmentasiya tapşırıqlarını və onların metriklərini fərqləndirmək",
      "level": "analyze"
    }
  ],
  "mediaReferences": [
    "ch12.media.cnn-architecture"
  ],
  "interactiveDemoReferences": [
    "conv-explorer",
    "cnn-shapes",
    "iou-nms"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch12.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch12.convolution",
      "slug": "convolutional-layers",
      "title": "Konvolyusiya qatları",
      "description": "Görmə qabığından ilham, konvolyusiya əməliyyatı, filtrlər, əlamət xəritələri, addım və doldurma; PyTorch-da Conv2d.",
      "type": "visual-simulation",
      "estimatedDuration": 60,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "Conv2d",
        "stride",
        "padding"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch11"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch12.convolution.obj1",
          "text": "Konvolyusiyanın çıxış formasını və parametr sayını hesablamaq",
          "level": "apply"
        },
        {
          "id": "ch12.convolution.obj2",
          "text": "Filtrin hansı naxışları aşkarladığını izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "visual-cortex",
          "title": "Görmə qabığının arxitekturası",
          "kind": "concept"
        },
        {
          "id": "convolution",
          "title": "Konvolyusiya əməliyyatı",
          "kind": "math"
        },
        {
          "id": "filters",
          "title": "Filtrlər və əlamət xəritələri",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: filtri sürüşdürün",
          "kind": "visualization"
        },
        {
          "id": "pytorch",
          "title": "PyTorch-da konvolyusiya qatları",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: konvolyusiyanın əsasları",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "convolutional-neural-network",
        "convolutional-layer",
        "filter",
        "feature-map",
        "stride",
        "padding",
        "receptive-field"
      ],
      "mediaReferences": [
        "ch12.media.cnn-architecture"
      ],
      "interactiveDemoReferences": [
        "conv-explorer"
      ],
      "codeExampleIds": [
        "ch12.code.conv"
      ],
      "quizId": "ch12.quiz.convolution",
      "exerciseIds": [
        "ch12.ex.custom-filters"
      ],
      "resourceIds": [
        "res.cs231n",
        "res.pytorch-docs"
      ]
    },
    {
      "id": "ch12.pooling-cnn",
      "slug": "pooling-and-cnn",
      "title": "Pooling və ilk CNN",
      "description": "Maks və orta pooling, yerdəyişməyə dözümlülük, qlobal orta pooling, tipik CNN quruluşu; rəqəmlər üçün CNN və MLP-nin müqayisəsi.",
      "type": "code-lab",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "MaxPool2d",
        "AdaptiveAvgPool2d"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch12.convolution"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch12.pooling-cnn.obj1",
          "text": "Pooling-in rolunu və məhdudiyyətlərini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch12.pooling-cnn.obj2",
          "text": "Kiçik CNN qurub MLP ilə müqayisə etmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "pooling",
          "title": "Pooling qatları",
          "kind": "concept"
        },
        {
          "id": "invariance",
          "title": "İnvariantlıq və onun qiyməti",
          "kind": "concept"
        },
        {
          "id": "architecture",
          "title": "Tipik CNN quruluşu",
          "kind": "concept"
        },
        {
          "id": "simulation",
          "title": "Kalkulyator: formalar və parametrlər",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: pooling və rəqəmlər üçün CNN",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "pooling-layer",
        "max-pooling",
        "global-average-pooling",
        "data-augmentation"
      ],
      "interactiveDemoReferences": [
        "cnn-shapes"
      ],
      "codeExampleIds": [
        "ch12.code.pooling",
        "ch12.code.cnn"
      ],
      "quizId": "ch12.quiz.pooling-cnn",
      "exerciseIds": [
        "ch12.ex.augment"
      ],
      "resourceIds": [
        "res.cs231n"
      ]
    },
    {
      "id": "ch12.architectures",
      "slug": "cnn-architectures",
      "title": "CNN arxitekturaları və öncədən öyrədilmiş modellər",
      "description": "LeNet-5, AlexNet, GoogLeNet, ResNet, Xception, SENet, MobileNet, EfficientNet, ConvNeXt; arxitektura seçimi, GPU yaddaşı və TorchVision modelləri ilə köçürmə öyrənməsi.",
      "type": "theory",
      "estimatedDuration": 65,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "ResNet",
        "EfficientNet",
        "TorchVision"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch12.pooling-cnn"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch12.architectures.obj1",
          "text": "Qalıq bağlantılarının dərin şəbəkələrin təlimini niyə asanlaşdırdığını izah etmək",
          "level": "understand"
        },
        {
          "id": "ch12.architectures.obj2",
          "text": "Tapşırıq və resurslara görə arxitektura seçmək və öncədən öyrədilmiş modeli uyğunlaşdırmaq",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "early",
          "title": "LeNet-5 və AlexNet",
          "kind": "concept"
        },
        {
          "id": "googlenet",
          "title": "GoogLeNet və inception modulları",
          "kind": "concept"
        },
        {
          "id": "resnet",
          "title": "ResNet: qalıq bağlantıları",
          "kind": "concept"
        },
        {
          "id": "efficient",
          "title": "Səmərəli arxitekturalar",
          "kind": "concept"
        },
        {
          "id": "choosing",
          "title": "Arxitekturanın seçimi və GPU yaddaşı",
          "kind": "concept"
        },
        {
          "id": "pretrained",
          "title": "TorchVision-un öncədən öyrədilmiş modelləri",
          "kind": "step-by-step"
        },
        {
          "id": "python",
          "title": "Python: ResNet-34 və digərləri",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "residual-connection",
        "depthwise-separable-convolution",
        "batch-normalization",
        "transfer-learning"
      ],
      "codeExampleIds": [
        "ch12.code.arch"
      ],
      "quizId": "ch12.quiz.architectures",
      "exerciseIds": [
        "ch12.ex.transfer-resnet"
      ],
      "resourceIds": [
        "res.torchvision-models"
      ]
    },
    {
      "id": "ch12.detection",
      "slug": "object-detection",
      "title": "Lokalizasiya və obyekt aşkarlanması",
      "description": "Təsnifat + lokalizasiya, əhatə edən qutular, IoU, NMS, mAP, iki- və bir-mərhələli detektorlar (Faster R-CNN, YOLO) və obyekt izləmə.",
      "type": "visual-simulation",
      "estimatedDuration": 65,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "IoU",
        "NMS",
        "YOLO"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch12.architectures"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch12.detection.obj1",
          "text": "İki çıxışlı (təsnifat + reqressiya) şəbəkə qurub IoU ilə qiymətləndirmək",
          "level": "apply"
        },
        {
          "id": "ch12.detection.obj2",
          "text": "NMS-in işini və detektorların əsas növlərini izah etmək",
          "level": "understand"
        }
      ],
      "sections": [
        {
          "id": "localization",
          "title": "Təsnifat və lokalizasiya",
          "kind": "concept"
        },
        {
          "id": "iou-nms",
          "title": "IoU və NMS",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: NMS",
          "kind": "visualization"
        },
        {
          "id": "detectors",
          "title": "Detektor arxitekturaları",
          "kind": "concept"
        },
        {
          "id": "tracking",
          "title": "Obyekt izləmə",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: lokalizasiya, IoU və NMS",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "object-detection",
        "bounding-box",
        "intersection-over-union",
        "non-max-suppression",
        "mean-average-precision",
        "yolo"
      ],
      "interactiveDemoReferences": [
        "iou-nms"
      ],
      "codeExampleIds": [
        "ch12.code.loc"
      ],
      "quizId": "ch12.quiz.detection",
      "exerciseIds": [
        "ch12.ex.giou"
      ],
      "resourceIds": [
        "res.torchvision-ops",
        "res.torchvision-models"
      ]
    },
    {
      "id": "ch12.segmentation",
      "slug": "semantic-segmentation",
      "title": "Semantik seqmentasiya",
      "description": "Piksel səviyyəsində təsnifat: tam konvolyusiya şəbəkələri, transpozisiyalı konvolyusiya, U-Net və nüsxə seqmentasiyası.",
      "type": "code-lab",
      "estimatedDuration": 55,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "FCN",
        "ConvTranspose2d",
        "U-Net"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch12.detection"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch12.segmentation.obj1",
          "text": "Seqmentasiya şəbəkəsində kodlayıcı, dekodlayıcı və qısa yolların rolunu izah etmək",
          "level": "understand"
        },
        {
          "id": "ch12.segmentation.obj2",
          "text": "Kiçik U-Net öyrədib mIoU ilə qiymətləndirmək",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "semantic",
          "title": "Seqmentasiya növləri",
          "kind": "concept"
        },
        {
          "id": "fcn",
          "title": "Tam konvolyusiya şəbəkələri",
          "kind": "concept"
        },
        {
          "id": "transposed",
          "title": "Transpozisiyalı konvolyusiya",
          "kind": "math"
        },
        {
          "id": "unet",
          "title": "U-Net",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: kiçik U-Net",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "semantic-segmentation",
        "instance-segmentation",
        "fully-convolutional-network",
        "transposed-convolution",
        "u-net"
      ],
      "codeExampleIds": [
        "ch12.code.seg"
      ],
      "quizId": "ch12.quiz.segmentation",
      "exerciseIds": [
        "ch12.ex.dice"
      ],
      "resourceIds": [
        "res.torchvision-models"
      ]
    }
  ]
};
