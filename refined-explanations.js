window.REFINED_EXPLANATIONS = {
  1: {
    category: "深度学习与神经网络",
    concept: "GRU / RNN",
    meaning: "这题考 GRU 的归类。GRU 全称是门控循环单元，属于循环神经网络 RNN 的一种改进结构，常用于文本、语音、时间序列等有先后顺序的数据。",
    clue: "看到 GRU、LSTM，要先想到 RNN 家族；看到 CNN 才主要想到图像卷积；看到 GAN 才想到生成对抗。",
    example: "比如根据一句话前面的词预测下一个词，模型需要记住前文信息，这类序列问题就常用 RNN/LSTM/GRU。",
    options: {
      A: "不选。前馈神经网络的信息只从输入流向输出，没有循环记忆结构。",
      B: "不选。卷积神经网络 CNN 主要用于图像等局部特征提取任务。",
      C: "正确。GRU 是 RNN 的门控改进结构，属于循环神经网络。",
      D: "不选。生成对抗网络 GAN 由生成器和判别器组成，重点是生成，不是处理序列记忆。"
    }
  },
  7: {
    category: "深度学习与神经网络",
    concept: "深度学习模型归类",
    meaning: "这题考哪些模型属于深度学习神经网络。CNN、RNN、LSTM 都是神经网络结构；Logistic 通常指逻辑回归，是传统机器学习模型。",
    clue: "考试里看到“不属于深度学习神经网络”，优先排除传统机器学习模型，如 Logistic、SVM、决策树等。",
    example: "CNN 像会看图片的网络，RNN/LSTM 像会看上下文的网络；逻辑回归更像用一条简单规则做二分类。",
    options: {
      A: "不选。CNN 是卷积神经网络，属于典型深度学习模型。",
      B: "不选。RNN 是循环神经网络，属于深度学习模型。",
      C: "正确。Logistic 通常指逻辑回归，是传统机器学习中的线性分类模型，不属于深度学习神经网络。",
      D: "不选。LSTM 是 RNN 的改进结构，属于深度学习神经网络。"
    }
  },
  8: {
    category: "深度学习与神经网络",
    concept: "优化器 / 激活函数",
    meaning: "这题里的“加速器”实际是在考优化器。Adam 是常用优化器，可以加快模型收敛；Sigmoid、ReLU、Tanh 是激活函数。",
    clue: "Adam、SGD、RMSprop 是优化器；Sigmoid、ReLU、Tanh 是激活函数。两类一定要分开。",
    example: "训练模型像下山找最低点，Adam 像会自动调整步长的走法；ReLU 只是神经元内部的非线性开关。",
    options: {
      A: "不选。Sigmoid 是激活函数，常把输出压到 0 到 1。",
      B: "不选。ReLU 是激活函数，不是优化器。",
      C: "不选。Tanh 是激活函数，输出范围通常在 -1 到 1。",
      D: "正确。Adam 是常用优化器，能帮助参数更快、更稳定地更新。"
    }
  },
  9: {
    category: "深度学习与神经网络",
    concept: "GoogLeNet / 全局平均池化",
    meaning: "这题考 GoogLeNet 的结构设计。GoogLeNet 用全局平均池化替代传统全连接层，从而显著减少参数数量。",
    clue: "关键词是“代替全连接层、减少参数数量”，答案通常指全局平均池化 GAP。",
    example: "如果一个特征图有很多位置，全连接层会给每个位置都连权重；全局平均池化则把每个通道取一个平均值，参数少很多。",
    options: {
      A: "不选。卷积层主要负责提取局部特征，本身也有参数。",
      B: "不选。解码层常见于编码器-解码器结构，不是 GoogLeNet 替代全连接层的关键。",
      C: "正确。全局平均池化可以替代全连接层，减少参数和过拟合风险。",
      D: "不选。编码层不是本题所问的 GoogLeNet 设计点。"
    }
  },
  33: {
    category: "深度学习与神经网络",
    concept: "图像分类网络",
    meaning: "这题考常见图像分类网络。VGG、ResNet、SENet 都是图像分类相关 CNN 网络；RNN 主要处理序列数据，不是典型图像分类网络。",
    clue: "图像分类常见 CNN 系列：VGG、ResNet、SENet、AlexNet、GoogLeNet；序列任务常见 RNN/LSTM/GRU。",
    example: "识别图片里是猫还是狗，常用 CNN 系列；预测一句话下一个词，常用 RNN 系列。",
    options: {
      A: "不选。VGG 是经典 CNN 图像分类网络。",
      B: "正确。RNN 是循环神经网络，主要用于序列数据，不是常见图像分类网络。",
      C: "不选。ResNet 是经典图像分类网络，核心思想是残差连接。",
      D: "不选。SENet 是图像网络中的注意力增强结构。"
    }
  },
  36: {
    category: "框架工具与平台",
    concept: "TensorBoard",
    meaning: "这题考 TensorBoard 的来源和作用。TensorBoard 是 TensorFlow 官方提供的深度学习可视化工具。",
    clue: "TensorBoard 对应 TensorFlow，可视化训练曲线、计算图、指标等。",
    example: "训练模型时，可以用 TensorBoard 看 loss 是否下降、accuracy 是否上升。",
    options: {
      A: "不选。Python 有很多可视化库，如 matplotlib，但 TensorBoard 不是 Python 官方工具包。",
      B: "不选。ModelArts 是华为云 AI 平台，不是 TensorBoard 的来源。",
      C: "不选。MXNet 有自己的生态，TensorBoard 与 TensorFlow 更直接对应。",
      D: "正确。TensorBoard 是 TensorFlow 官方常用的深度学习可视化工具。"
    }
  },
  39: {
    category: "深度学习与神经网络",
    concept: "权重共享 / RNN",
    meaning: "这题考神经网络里的权重共享。循环神经网络在不同时间步使用同一组参数处理序列，因此具有权重共享特点。",
    clue: "RNN 在时间维度上共享权重；CNN 在空间位置上共享卷积核。考试给的选项里有 RNN 时，本题选循环神经网络。",
    example: "处理一句话的第 1 个词、第 2 个词、第 3 个词时，RNN 会重复使用同一套参数。",
    options: {
      A: "不选。大脑神经网络不是常规深度学习结构名称。",
      B: "正确。循环神经网络在序列的不同时间步共享权重。",
      C: "不选。普通全连接网络每层连接通常有各自参数，不是本题考点。",
      D: "不选。机器神经网络不是标准模型结构名称。"
    }
  },
  41: {
    category: "深度学习与神经网络",
    concept: "激活函数 / 非线性",
    meaning: "这题考神经网络为什么能表达复杂关系。ReLU 是激活函数，作用是引入非线性。",
    clue: "“引入非线性”四个字通常对应激活函数，如 ReLU、Sigmoid、Tanh。",
    example: "没有非线性时，多层网络叠起来仍像简单线性变换；加 ReLU 后才能拟合更复杂的边界。",
    options: {
      A: "不选。随机梯度下降是优化方法，用来更新参数。",
      B: "正确。ReLU 是激活函数，会给神经网络引入非线性。",
      C: "不选。卷积函数主要提取局部特征，不是“引入非线性”的标准答案。",
      D: "不选。B 是正确选项。"
    }
  },
  89: {
    category: "框架工具与平台",
    concept: "TensorFlow2 / tf.function",
    meaning: "这题考 TensorFlow2 的执行模式。Eager Execution 便于调试，@tf.function 可以把 Python 函数转换为图执行，提高性能和部署友好性。",
    clue: "TensorFlow2 中看到“从即时执行转图执行”，常抓 @tf.function。",
    example: "调试时一步步运行很方便；部署时希望变成图，让执行更高效稳定。",
    options: {
      A: "不选。tf.session 是 TensorFlow1.x 风格，不是 TF2 转图执行的常用方式。",
      B: "正确。@tf.function 修饰符可以把函数转换为 TensorFlow 图执行。",
      C: "不选。tf.train 是训练相关命名空间，不是切换执行模式的答案。",
      D: "不选。tf.convert_to_tensor 是把数据转换为张量，不是图执行转换。"
    }
  },
  98: {
    category: "框架工具与平台",
    concept: "深度学习框架",
    meaning: "这题考常见深度学习开发框架。MXNet、TensorFlow、PyTorch 都是框架；C++ 是编程语言，不是深度学习框架。",
    clue: "框架是工具平台，语言是编程语言。C++、Python、Java 本身不是深度学习框架。",
    example: "你可以用 Python 调 PyTorch，也可以用 C++ 写程序，但 PyTorch/TensorFlow 才是框架。",
    options: {
      A: "不选。MXNet 是深度学习框架。",
      B: "正确。C++ 是编程语言，不是常见深度学习开发框架。",
      C: "不选。TensorFlow 是常见深度学习框架。",
      D: "不选。PyTorch 是常见深度学习框架。"
    }
  },
  146: {
    category: "框架工具与平台",
    concept: "TensorFlow2 运算符",
    meaning: "这题按题库答案考 TensorFlow2 运算符识别。题库认为 //、@、pow 可用，而 ^ 不是 TensorFlow2 支持的对应数学运算符。",
    clue: "考试按题库记：矩阵乘法常见 @，乘方可用 pow；^ 在 Python 中是按位异或，不是幂运算。",
    example: "Python 中 2 ** 3 或 pow(2,3) 表示 8；2 ^ 3 表示按位异或，结果不是 8。",
    options: {
      A: "不选。// 是整除运算符。",
      B: "不选。@ 可表示矩阵乘法。",
      C: "不选。pow 可表示乘方相关运算。",
      D: "正确。^ 在 Python 语义中是按位异或，不是常规 TensorFlow 乘方运算符。"
    }
  },
  160: {
    category: "计算机视觉 / 目标检测",
    concept: "Two-Stage 目标检测",
    meaning: "这题考目标检测算法分类。R-CNN、Fast R-CNN、Faster R-CNN 是 Two-Stage；SSD 是 One-Stage，因此不属于基于区域建议的 Two-Stage 典型算法。",
    clue: "R-CNN 系列通常是 Two-Stage；SSD、YOLO 通常是 One-Stage。",
    example: "Two-Stage 像先圈出可能有目标的区域，再判断是什么；SSD 像一次性直接预测目标位置和类别。",
    options: {
      A: "不选。R-CNN 是典型 Two-Stage 目标检测算法。",
      B: "不选。Fast R-CNN 属于 R-CNN 系列 Two-Stage 方法。",
      C: "不选。Faster R-CNN 属于 Two-Stage 方法。",
      D: "正确。SSD 是 One-Stage 目标检测算法，不属于该类典型算法。"
    }
  },
  162: {
    category: "深度学习与神经网络",
    concept: "CNN 基本结构",
    meaning: "这题考 CNN 的典型组成。卷积神经网络通常包括卷积层、池化层和全连接层。",
    clue: "CNN 三件套：卷积提特征，池化降尺寸，全连接做分类。",
    example: "识别图片时，卷积层看边缘纹理，池化层压缩信息，全连接层输出类别。",
    options: {
      A: "不选。隐藏层是宽泛说法，不是 CNN 典型结构填空。",
      B: "不选。输出层是网络整体部分，但本题考 CNN 中常见的池化层。",
      C: "正确。CNN 常由卷积层、池化层、全连接层等组成。",
      D: "不选。输入层是数据进入网络的地方，不是本题空缺的结构。"
    }
  },
  164: {
    category: "深度学习与神经网络",
    concept: "Softmax / 多分类",
    meaning: "这题考多分类输出层常用函数。Softmax 会把多个类别的输出转换成概率分布，适合多分类。",
    clue: "二分类常见 Sigmoid；多分类常见 Softmax。",
    example: "识别猫、狗、鸟三类时，Softmax 可以输出 0.7、0.2、0.1 这样的类别概率。",
    options: {
      A: "不选。Sigmoid 常用于二分类或多标签场景。",
      B: "不选。Tanh 是隐藏层常见激活函数，不是多分类输出的标准答案。",
      C: "正确。Softmax 常用于多分类输出层。",
      D: "不选。ReLU 常用于隐藏层激活。"
    }
  },
  188: {
    category: "框架工具与平台",
    concept: "TensorFlow2 模型保存",
    meaning: "这题按题库答案考 TensorFlow2 保存和加载相关函数。题库答案给的是 tf.save_model。实际工程中还常见 model.save_weights、model.load_weights、tf.keras.models.save_model 等写法。",
    clue: "考试先按题库答案记；真正写代码时要以当前框架官方 API 为准。",
    example: "如果只保存参数，工程中常说 save_weights；如果保存整个模型结构和参数，常说 save_model/model.save。",
    options: {
      A: "不选。这个选项像保存权重，但题库给的标准答案不是它。",
      B: "不选。load_model 偏加载模型，不是“保存和加载模型权重”的题库答案。",
      C: "正确。按本题库答案选择 tf.save_model；实际开发需结合具体 TensorFlow API 使用。",
      D: "不选。load_weights 偏加载权重，不是本题库给定答案。"
    }
  },
  190: {
    category: "深度学习与神经网络",
    concept: "优化器",
    meaning: "这题考常用优化器。SGD、RMSprop、Adam 都是深度学习中常见优化器。",
    clue: "如果选项都是常见优化器，并出现“所有选项都正确”，通常选所有选项。",
    example: "训练神经网络时，优化器负责根据梯度更新权重，让损失逐渐下降。",
    options: {
      A: "不单选。SGD 是常见优化器。",
      B: "不单选。RMSprop 是常见优化器。",
      C: "不单选。Adam 是常见优化器。",
      D: "正确。SGD、RMSprop、Adam 都是常用优化器。"
    }
  },
  191: {
    category: "框架工具与平台",
    concept: "TensorFlow2 / Keras models",
    meaning: "这题考 TensorFlow2 中创建神经网络模型的常用模块。tf.keras.models 是 Keras 模型相关模块。",
    clue: "TensorFlow2 搭模型，常见入口是 tf.keras，模型相关看 models，层相关看 layers。",
    example: "用 tf.keras.models.Sequential 可以顺序堆叠 Dense、Conv2D 等层。",
    options: {
      A: "不选。tf.create_model 不是常见标准模块名。",
      B: "不选。tf.neural_network 不是 TensorFlow2 创建模型的常用模块。",
      C: "正确。tf.keras.models 是 TensorFlow2 中 Keras 模型相关模块。",
      D: "不选。tf.build_network 不是常见标准模块名。"
    }
  },
  192: {
    category: "深度学习与神经网络",
    concept: "ReLU 全称",
    meaning: "这题考 ReLU 的英文含义。ReLU 是 Rectified Linear Unit，题库选项中对应 Rectified。",
    clue: "ReLU = Rectified Linear Unit，记住 Rectified 表示“修正的”。",
    example: "ReLU 的函数形式常写作 max(0, x)，负数被修正为 0。",
    options: {
      A: "正确。ReLU 中的 R 来自 Rectified。",
      B: "不选。Radial 不是 ReLU 的含义。",
      C: "不选。Random 表示随机，不是 ReLU。",
      D: "不选。Rational 表示有理的，不是 ReLU。"
    }
  },
  193: {
    category: "框架工具与平台",
    concept: "Keras Sequential",
    meaning: "这题考 Keras Sequential 模型适用场景。Sequential 适合一层接一层的简单线性堆叠模型。",
    clue: "Sequential = 顺序堆叠；复杂多输入多输出通常用 Functional API 或子类化。",
    example: "输入层后接 Dense，再接 ReLU，再接 Dense 输出，这种一路向前的结构适合 Sequential。",
    options: {
      A: "不选。多输入多输出模型通常不适合简单 Sequential。",
      B: "不选。复杂非线性拓扑结构更适合 Functional API。",
      C: "正确。Sequential 适合简单线性堆叠模型。",
      D: "不选。RNN 可以作为层加入模型，但“适用于循环神经网络”不是本题最佳答案。"
    }
  },
  195: {
    category: "框架工具与平台",
    concept: "TensorFlow2 / fit",
    meaning: "这题按题库答案考 TensorFlow2 模型训练函数。Keras 中常用 model.fit 进行模型训练，题库选项写作 tf.fit。",
    clue: "考试看到“模型训练主要循环函数”，抓 fit；实际代码里通常是 model.fit(...)。",
    example: "训练图片分类模型时，常写 model.fit(train_data, epochs=10)。",
    options: {
      A: "不选。tf.train_loop 不是常见标准用法。",
      B: "正确。按题库选 tf.fit；实际开发中常见写法是 model.fit。",
      C: "不选。tf.training 不是常见训练入口。",
      D: "不选。tf.train 是训练相关命名空间，不是 Keras 训练主函数。"
    }
  },
  197: {
    category: "框架工具与平台",
    concept: "TensorFlow2 / 保存整个模型",
    meaning: "这题按题库答案考保存整个模型。题库答案是 tf.save_model。实际 TensorFlow/Keras 中常见 model.save 或 tf.keras.models.save_model。",
    clue: "考试先记题库答案；工程实践要区分保存整个模型和只保存权重。",
    example: "保存整个模型通常包含结构、权重和训练配置；只保存权重则不能单独恢复完整结构。",
    options: {
      A: "正确。按题库答案选择 tf.save_model；实际代码要查看当前 TensorFlow API。",
      B: "不选。tf.save 不是本题库给定答案。",
      C: "不选。保存计算图不是保存整个模型的题库答案。",
      D: "不选。tf.export_model 不是题库标准答案。"
    }
  },
  200: {
    category: "框架工具与平台",
    concept: "TensorFlow2 / 模型评估",
    meaning: "这题按题库答案考模型评估相关函数，答案给的是 tf.metrics。实际 Keras 模型常用 model.evaluate 评估，metrics 更偏评价指标集合。",
    clue: "考试按题库选 tf.metrics；理解上要知道 metrics 表示评估指标，如 accuracy、precision、recall。",
    example: "训练后看准确率、精确率、召回率，这些都属于指标 metrics。",
    options: {
      A: "不选。tf.evaluate 不是本题库给定答案。",
      B: "正确。按题库答案选 tf.metrics；实际开发中模型评估常见 model.evaluate。",
      C: "不选。tf.scoring 不是常见 TensorFlow2 标准入口。",
      D: "不选。tf.validate 不是本题库答案。"
    }
  },
  222: {
    category: "深度学习与神经网络",
    concept: "CNN 应用",
    meaning: "这题考 CNN 的典型应用。卷积神经网络擅长提取图像局部特征，因此常用于图像识别。",
    clue: "CNN 对图像；RNN 对序列；强化学习对奖励决策；聚类对无标签分组。",
    example: "人脸识别、猫狗分类、车牌识别，都常用 CNN 或其改进网络。",
    options: {
      A: "不选。自然语言处理更常见 RNN、Transformer 等模型。",
      B: "正确。CNN 常用于图像识别。",
      C: "不选。强化学习是一类学习范式，不是 CNN 的典型应用答案。",
      D: "不选。聚类分析常属于无监督机器学习。"
    }
  },
  226: {
    category: "深度学习与神经网络",
    concept: "激活函数",
    meaning: "这题考常见激活函数。TanH 是激活函数；交叉熵是损失函数，AdaBoost 和遗传算法不是神经网络激活函数。",
    clue: "常见激活函数：Sigmoid、Tanh、ReLU、Softmax。",
    example: "Tanh 可以把神经元输出压到 -1 到 1，帮助网络表达非线性。",
    options: {
      A: "不选。交叉熵是损失函数，不是激活函数。",
      B: "正确。TanH 是常见激活函数。",
      C: "不选。AdaBoost 是集成学习算法。",
      D: "不选。遗传算法是优化搜索类算法，不是激活函数。"
    }
  },
  238: {
    category: "深度学习与神经网络",
    concept: "LSTM 应用",
    meaning: "这题考 LSTM 能解决哪些序列相关问题。LSTM 是处理序列长期依赖的结构，可用于自然语言处理、语音识别等；题库把图像处理也纳入选项后给出“所有以上”。",
    clue: "考试按题库选所有以上；核心理解是 LSTM 更擅长序列和长期依赖。",
    example: "机器翻译、语音转文字、时间序列预测都可以用 LSTM 处理上下文依赖。",
    options: {
      A: "不单选。图像处理不是 LSTM 最典型场景，但题库将其纳入“所有以上”的范围。",
      B: "不单选。自然语言处理是 LSTM 典型应用。",
      C: "不单选。语音识别也是序列建模任务，可用 LSTM。",
      D: "正确。按本题库答案选择所有以上。"
    }
  },
  245: {
    category: "深度学习与神经网络",
    concept: "RNN / 时序数据",
    meaning: "这题考 RNN 的核心用途。循环神经网络专门用于处理时序或序列数据。",
    clue: "RNN = 序列/时序/上下文；CNN = 图像/空间局部特征。",
    example: "股票价格、传感器数据、文本句子、语音信号都具有先后顺序。",
    options: {
      A: "不选。静态数据不是 RNN 的核心特点。",
      B: "不选。动态说法太宽泛，不如时序准确。",
      C: "正确。RNN 专门处理时序数据。",
      D: "不选。空间数据更常和 CNN 联系。"
    }
  },
  252: {
    category: "框架工具与平台",
    concept: "TensorFlow2 高级 API",
    meaning: "这题按题库答案考 TensorFlow2 高级 API，答案是 tf.estimator。需要注意，实际 TensorFlow2 中更常用 tf.keras 进行模型定义和训练。",
    clue: "考试按题库选 tf.estimator；实操学习时重点也要认识 tf.keras。",
    example: "Keras 像更常用的高层搭积木方式，Estimator 是 TensorFlow 生态中的高级封装接口之一。",
    options: {
      A: "不选。tf.define 不是常见标准 API。",
      B: "不选。tf.train 更偏训练相关命名空间。",
      C: "正确。按题库答案选择 tf.estimator。",
      D: "不选。tf.build 不是题库答案。"
    }
  },
  254: {
    category: "框架工具与平台",
    concept: "Keras API",
    meaning: "这题考 Keras API 的用途。Keras 可用于创建神经网络模型，也可配合数据预处理、损失函数、训练评估等流程。",
    clue: "题目问 Keras API 用于什么，选项覆盖建模、预处理、损失计算时，题库答案是所有选项都正确。",
    example: "用 Keras 搭模型、指定 loss、调用 fit 训练，是一套高层深度学习工作流。",
    options: {
      A: "不单选。Keras 可以创建神经网络模型。",
      B: "不单选。Keras 生态中包含预处理相关工具。",
      C: "不单选。Keras 训练时会使用损失函数计算。",
      D: "正确。按题库答案，以上用途都包括。"
    }
  },
  329: {
    category: "深度学习与神经网络",
    concept: "Tanh 输出范围",
    meaning: "这题考 Tanh 激活函数的输出范围。Tanh 的输出范围是 [-1, 1]。",
    clue: "Sigmoid 输出 0 到 1；Tanh 输出 -1 到 1；ReLU 小于 0 输出 0。",
    example: "输入很大的正数时 Tanh 接近 1，输入很大的负数时接近 -1。",
    options: {
      A: "正确。Tanh 激活函数输出范围在 [-1, 1]。",
      B: "不选。这个说法是正确的，不是错误。"
    }
  },
  332: {
    category: "深度学习与神经网络",
    concept: "Sigmoid / 二分类",
    meaning: "这题考 Sigmoid 的常见用途。Sigmoid 输出范围为 0 到 1，常用于二分类输出层表示正类概率。",
    clue: "二分类输出常见 Sigmoid；多分类输出常见 Softmax。",
    example: "判断邮件是否为垃圾邮件，输出 0.8 可以理解为垃圾邮件概率较高。",
    options: {
      A: "正确。Sigmoid 常用于二分类问题的输出层。",
      B: "不选。题干说法成立。"
    }
  },
  336: {
    category: "深度学习与神经网络",
    concept: "ReLU",
    meaning: "这题考 ReLU 的定义。ReLU 即 Rectified Linear Unit，是深度学习中非常常用的激活函数。",
    clue: "ReLU = Rectified Linear Unit = 常用激活函数。",
    example: "ReLU 常写作 max(0, x)，负数变 0，正数保留。",
    options: {
      A: "正确。ReLU 是常用激活函数。",
      B: "不选。题干说法成立。"
    }
  },
  339: {
    category: "框架工具与平台",
    concept: "TensorFlow",
    meaning: "这题考 TensorFlow 的基本属性。TensorFlow 是开源深度学习框架。",
    clue: "TensorFlow、PyTorch、MindSpore、MXNet 都常作为深度学习框架出现。",
    example: "可以用 TensorFlow 搭建、训练和部署神经网络模型。",
    options: {
      A: "正确。TensorFlow 是开源深度学习框架。",
      B: "不选。题干说法成立。"
    }
  },
  340: {
    category: "深度学习与神经网络",
    concept: "CNN / 图像处理",
    meaning: "这题考 CNN 的应用。卷积神经网络常用于图像处理和图像识别任务。",
    clue: "CNN 和图像强相关，RNN 和序列强相关。",
    example: "识别人脸、检测车辆、判断图片类别都常用 CNN。",
    options: {
      A: "正确。CNN 常用于图像处理。",
      B: "不选。题干说法成立。"
    }
  },
  344: {
    category: "框架工具与平台",
    concept: "TensorFlow 来源",
    meaning: "这题考 TensorFlow 的开发来源。TensorFlow 是由 Google 开发并开源的深度学习框架。",
    clue: "TensorFlow 对应 Google；MindSpore 对应华为；PyTorch 起源于 Facebook/Meta 生态。",
    example: "在很多 AI 项目中，TensorFlow 被用来训练和部署深度学习模型。",
    options: {
      A: "正确。TensorFlow 是由 Google 开发的深度学习框架。",
      B: "不选。题干说法成立。"
    }
  },
  11: {
    category: "自然语言处理 NLP",
    concept: "语言模型",
    meaning: "这题考语言模型能做什么。语言模型学习词序列的概率分布，所以能预测下一个词、计算句子概率，也能用于文本生成；风格迁移在传统考题中通常指图像风格迁移，不属于语言模型核心问题。",
    clue: "语言模型三件事：预测下一个词、估计句子概率、生成文本。",
    example: "输入“人工智能训练师需要学习”，语言模型可以预测后面可能接“数据标注”“模型评估”等词。",
    options: {
      A: "不选。文本生成是语言模型的典型应用。",
      B: "不选。根据上文预测下一个词是语言模型的核心训练目标之一。",
      C: "不选。语言模型可以度量一个句子或词序列出现的概率。",
      D: "正确。传统考题中的风格迁移通常指图像风格迁移，不是语言模型核心问题。"
    }
  },
  12: {
    category: "自然语言处理 NLP",
    concept: "Word2vec / CBOW",
    meaning: "这题考 Word2vec 的实现思想。题库给出的“通过上下文预测中心词”对应 CBOW 思想，是 Word2vec 的经典训练方式之一。",
    clue: "CBOW：上下文预测中心词；Skip-gram：中心词预测上下文。",
    example: "句子“我喜欢学习人工智能”中，用“我、喜欢、人工智能”等上下文去预测中间的“学习”，就是 CBOW 思路。",
    options: {
      A: "正确。通过上下文预测中心词是 Word2vec 的 CBOW 思想。",
      B: "不选。中心词预测中心词没有学习上下文关系。",
      C: "不选。上下文预测上下文不是 Word2vec 的标准表述。",
      D: "不选。A 是 Word2vec 的经典实现思想之一。"
    }
  },
  13: {
    category: "自然语言处理 NLP",
    concept: "NLP 应用",
    meaning: "这题考自然语言处理的应用范围。情感分析、智能问答、文本生成都是文本语言任务；风格迁移在传统 AI 考题里多指图像风格迁移。",
    clue: "NLP 处理文本语言；图像风格迁移属于计算机视觉方向。",
    example: "判断评论好坏是情感分析，客服机器人回答问题是智能问答，自动写文案是文本生成。",
    options: {
      A: "不选。情感分析是 NLP 的典型应用。",
      B: "不选。智能问答是 NLP 的典型应用。",
      C: "不选。文本生成是 NLP 的典型应用。",
      D: "正确。传统语境下风格迁移通常属于图像处理任务。"
    }
  },
  14: {
    category: "自然语言处理 NLP",
    concept: "中文分词工具",
    meaning: "这题考常用中文分词工具。jieba 是常见中文分词工具；gensim 是 NLP/主题模型/词向量库，TF-IDF 是特征表示方法，HMM 是模型。",
    clue: "问“分词工具”，优先找 jieba。",
    example: "把“人工智能训练师考试”切成“人工智能 / 训练师 / 考试”，可以用 jieba。",
    options: {
      A: "正确。jieba 是常用中文分词工具。",
      B: "不选。gensim 是常用 NLP 库，不是专门的中文分词工具。",
      C: "不选。TF-IDF 是文本特征权重方法，不是分词工具。",
      D: "不选。HMM 是隐马尔可夫模型，不是分词工具本身。"
    }
  },
  15: {
    category: "自然语言处理 NLP",
    concept: "HMM 三大问题",
    meaning: "这题考 HMM 的经典三大问题：评估、解码、学习。测试不是 HMM 的经典问题名称。",
    clue: "HMM 三问题固定记：评估 Evaluation、解码 Decoding、学习 Learning。",
    example: "分词或词性标注中，可以用解码找出最可能的隐藏状态序列。",
    options: {
      A: "不选。解码是 HMM 三大问题之一。",
      B: "不选。学习是 HMM 三大问题之一。",
      C: "不选。评估是 HMM 三大问题之一。",
      D: "正确。测试不是 HMM 经典三大问题的名称。"
    }
  },
  24: {
    category: "语音处理",
    concept: "语音特征提取",
    meaning: "这题问的是：在语音识别或语音处理里，哪些方法可以把原始声音转换成可供模型使用的“声学特征”。题干里的“不属于”表示要找出不是标准语音特征提取方法的选项。",
    clue: "考试考这个，是为了区分“真实存在的语音特征方法”和“看起来像缩写但不是标准术语的干扰项”。LPC、MFCC、LPCC 都是常见或相关的语音特征方法；LPCCC 多了一个 C，不是常见标准名称。",
    example: "做语音识别时，电脑不能直接理解一整段波形。通常先把声音切成短帧，再提取 MFCC、LPC、LPCC 这类数字特征，最后把特征送入识别模型。",
    terms: [
      {
        name: "语音信号",
        text: "人说话形成的声音波形。它本质上是随时间变化的连续信号，模型通常不能直接用原始波形做传统识别。"
      },
      {
        name: "特征提取",
        text: "把原始声音转换成更短、更稳定、更有代表性的数字特征。作用是保留和发音有关的信息，减少噪声和无关细节。"
      },
      {
        name: "LPC",
        text: "Linear Predictive Coding，线性预测编码。它用前面的语音采样点预测后面的采样点，常用来描述声道形状相关信息。"
      },
      {
        name: "MFCC",
        text: "Mel-Frequency Cepstral Coefficients，梅尔频率倒谱系数。它模拟人耳对不同频率的感知，是语音识别中非常经典、常见的声学特征。"
      },
      {
        name: "LPCC",
        text: "Linear Predictive Cepstral Coefficients，线性预测倒谱系数。它和 LPC 相关，也是语音特征表示方法。"
      },
      {
        name: "LPCCC",
        text: "不是常见标准语音特征提取方法名称。考试里它通常是把 LPCC 写得更像专业缩写的干扰项。"
      }
    ],
    options: {
      A: "不选。LPC 是线性预测编码，是语音信号处理中常见的特征提取或参数表示方法。它用于描述语音产生过程中的声道特性，所以属于语音信号特征提取相关方法。",
      B: "不选。MFCC 是梅尔频率倒谱系数，是语音识别中最典型的声学特征之一。很多传统语音识别系统都会先提取 MFCC，再送入模型。",
      C: "不选。LPCC 是线性预测倒谱系数，和 LPC 有关联，也是语音特征提取中的常见表示方法。",
      D: "正确。LPCCC 不是常见标准语音特征提取方法名称。它看起来像 LPCC，但多了一个 C，属于干扰项。题干问“不属于”，所以选 D。"
    }
  },
  28: {
    category: "自然语言处理 NLP",
    concept: "词义表示",
    meaning: "这题问的是：自然语言处理中，哪些方法可以表示“词的含义”或把词变成模型能处理的数字形式。题干里的“不用于”表示要选出不属于词义表示的方法。",
    clue: "考试考这个，是为了区分文本特征和语音特征。One-hot、Word2vec、GloVe 都用于表示词；MFCC 是语音声学特征，不表示词义。",
    example: "处理“苹果”这个词时，可以用 One-hot 或词向量表示它；处理一段录音时，才会提取 MFCC 表示声音特征。",
    terms: [
      {
        name: "词义表示",
        text: "把文字中的词转换成数字向量，让模型能计算词和词之间的关系。"
      },
      {
        name: "One-hot",
        text: "最简单的词表示方式。词表里每个词对应一个位置，当前词的位置为 1，其余为 0。缺点是不能表达词义相似度。"
      },
      {
        name: "Word2vec",
        text: "经典词向量方法，通过上下文学习词的向量表示。相似语义的词，向量通常更接近。"
      },
      {
        name: "GloVe",
        text: "Global Vectors，全局词向量方法，利用词在语料中的共现统计学习词向量。"
      },
      {
        name: "MFCC",
        text: "梅尔频率倒谱系数，是语音信号特征，用来表示声音，不是用来表示词义。"
      }
    ],
    options: {
      A: "不选。One-hot 可以表示词，虽然它很粗糙，不能表达“苹果”和“水果”更相近，但它仍然属于词表示方法。",
      B: "不选。Word2vec 是典型词向量方法，专门用于学习词的语义表示。",
      C: "不选。GloVe 也是词向量方法，用词共现统计学习词义表示。",
      D: "正确。MFCC 是语音信号特征，描述的是声音频率和人耳听觉相关信息，不描述词义。所以题目问“不用于词义表示”，选 D。"
    }
  },
  29: {
    category: "自然语言处理 NLP",
    concept: "文本预处理",
    meaning: "这题按题库答案考文本预处理。分词、去停用词、词形还原是常见预处理步骤；词法分析更像 NLP 分析任务，不属于本题列出的预处理方法。",
    clue: "预处理常记：分词、去停用词、词形还原、规范化。",
    example: "处理英文文本时，可以先分词，再去掉 the、a 这类停用词，再把 running 还原为 run。",
    options: {
      A: "正确。按题库答案，词法分析不属于这里列出的文本预处理方法。",
      B: "不选。分词是常见文本预处理方法。",
      C: "不选。去停用词是常见文本预处理方法。",
      D: "不选。词形还原是常见文本预处理方法。"
    }
  },
  76: {
    category: "自然语言处理 NLP",
    concept: "特殊字符 / UNK",
    meaning: "这题考 NLP 词汇表中的特殊符号。[UNK] 表示未知词或未登录词，用来处理训练词表中没有出现过的词。",
    clue: "常见特殊符号有 [PAD]、[UNK]、[CLS]、[SEP]、[MASK] 等；词性标签 ADJ/NOUN/VERB 不是这类通用特殊字符。",
    example: "词表里没有“新发明的词”，模型可以先用 [UNK] 代替它，表示未知词。",
    options: {
      A: "不选。[ADJ] 是形容词词性标签，不是通用未知词特殊字符。",
      B: "不选。[NOUN] 是名词词性标签。",
      C: "正确。[UNK] 表示未登录词或未知词，是常见特殊字符。",
      D: "不选。[VERB] 是动词词性标签。"
    }
  },
  104: {
    category: "自然语言处理 NLP",
    concept: "词向量训练算法",
    meaning: "这题考词向量算法。Word2Vec、FastText、GloVe 都是词向量训练方法；Negative Sampling 是训练中的负采样技巧，不是独立的词向量算法名称。",
    clue: "词向量算法记 Word2Vec、FastText、GloVe；Negative Sampling 是优化训练的技术。",
    example: "训练 Word2Vec 时可以用负采样来减少计算量，但不能把负采样当成一个完整词向量算法。",
    options: {
      A: "不选。Word2Vec 是经典词向量训练算法。",
      B: "不选。FastText 是词向量训练方法，能利用子词信息。",
      C: "不选。GloVe 是词向量训练方法。",
      D: "正确。Negative Sampling 是训练技巧，不是独立词向量算法。"
    }
  },
  23: {
    category: "语音识别 / 特征提取",
    concept: "传统语音识别流程",
    meaning: "这题问的是：传统语音识别从一段声音到识别出文字，中间通常会经历哪些步骤。题干里的“不包含”表示要选出不属于语音识别流程的那一项。",
    clue: "考试考这个，是为了区分“语音任务”和“图像任务”。传统语音识别流程通常包括语音预处理、声学特征提取、声学模型训练/识别；图像模型训练属于计算机视觉，不属于语音识别流程。",
    example: "比如把客服录音转成文字：先对音频降噪和切分，再提取 MFCC 等声学特征，再用声学模型识别语音内容。这里不需要训练图像模型。",
    terms: [
      {
        name: "语音预处理",
        text: "对原始音频做清理和整理，例如降噪、分帧、端点检测。目的是让后面的特征提取更稳定。"
      },
      {
        name: "声学特征提取",
        text: "把声音波形转换成模型可用的数字特征，例如 MFCC、LPC、LPCC。"
      },
      {
        name: "声学模型",
        text: "学习声音特征和发音单元之间关系的模型。传统语音识别中，它负责判断某段声音更像哪个音素或字词。"
      },
      {
        name: "图像模型训练",
        text: "训练处理图片的模型，例如图像分类、目标检测、人脸识别。它属于计算机视觉，不属于语音识别流程。"
      }
    ],
    options: {
      A: "不选。语音预处理属于传统语音识别流程，作用是对原始音频做降噪、分帧、端点检测等处理，让后续特征提取更稳定。",
      B: "不选。声学特征提取属于传统语音识别流程，作用是把声音波形转换成模型更容易处理的特征，例如 MFCC、LPC 等。",
      C: "不选。声学模型训练属于传统语音识别流程，作用是学习声音特征和语音单元之间的关系。",
      D: "正确。图像模型训练属于图像识别、目标检测等计算机视觉任务，不属于传统语音识别流程。所以题目问“不包含”，答案选 D。"
    }
  }
};
