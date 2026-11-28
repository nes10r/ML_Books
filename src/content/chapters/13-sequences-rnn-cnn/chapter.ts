import type { ChapterInput } from "@/lib/schemas";

export const chapter13: ChapterInput = {
  "id": "ch13",
  "slug": "sequences-rnn-cnn",
  "number": 13,
  "partId": "part-2",
  "title": "RNN və CNN ilə ardıcıllıqların emalı",
  "description": "Rekurrent neyronlar və zaman boyu geriyə yayılma; zaman sıralarının proqnozu (sadəlövh üsullar, SARIMA, xətti model, RNN-lər), çox addımlı proqnoz, LSTM, GRU, 1D konvolyusiyalar və WaveNet.",
  "estimatedDuration": 250,
  "difficulty": "advanced",
  "status": "published",
  "bookReference": {
    "chapter": 13,
    "originalTitle": "Processing Sequences Using RNNs and CNNs"
  },
  "tags": [
    "RNN",
    "LSTM",
    "GRU",
    "time series",
    "WaveNet"
  ],
  "prerequisites": [
    {
      "kind": "chapter",
      "chapterId": "ch12"
    }
  ],
  "learningObjectives": [
    {
      "id": "ch13.obj.rnn",
      "text": "Rekurrent neyronların işini, giriş/çıxış ardıcıllıq növlərini və zaman boyu geriyə yayılmanı izah etmək",
      "level": "understand"
    },
    {
      "id": "ch13.obj.forecast",
      "text": "Zaman sırası üçün əsas modellər qurub RNN-ləri düzgün qiymətləndirmək",
      "level": "apply"
    },
    {
      "id": "ch13.obj.multistep",
      "text": "Çox addımlı proqnoz strategiyalarını müqayisə etmək",
      "level": "analyze"
    },
    {
      "id": "ch13.obj.long",
      "text": "Uzun ardıcıllıqlar üçün LSTM, GRU, 1D konvolyusiya və WaveNet arasında seçim etmək",
      "level": "evaluate"
    }
  ],
  "mediaReferences": [
    "ch13.media.rnn-unrolled"
  ],
  "interactiveDemoReferences": [
    "rnn-unroll",
    "forecasting-baselines",
    "lstm-cell"
  ],
  "githubReferences": [],
  "quizIds": [
    "ch13.quiz.final"
  ],
  "lessons": [
    {
      "id": "ch13.recurrent",
      "slug": "recurrent-neurons",
      "title": "Rekurrent neyronlar və qatlar",
      "description": "Rekurrent neyron, zaman boyu açılma, yaddaş hüceyrələri, giriş və çıxış ardıcıllıqlarının növləri və zaman boyu geriyə yayılma.",
      "type": "visual-simulation",
      "estimatedDuration": 45,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "nn.RNN",
        "BPTT"
      ],
      "prerequisites": [
        {
          "kind": "chapter",
          "chapterId": "ch12"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch13.recurrent.obj1",
          "text": "Rekurrent neyronun hesablamasını və formalarını izah etmək",
          "level": "understand"
        },
        {
          "id": "ch13.recurrent.obj2",
          "text": "Zaman boyu geriyə yayılmada qradiyentin niyə söndüyünü göstərmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "neurons",
          "title": "Rekurrent neyronlar",
          "kind": "math"
        },
        {
          "id": "memory",
          "title": "Yaddaş hüceyrələri",
          "kind": "concept"
        },
        {
          "id": "io",
          "title": "Giriş və çıxış ardıcıllıqları",
          "kind": "concept"
        },
        {
          "id": "bptt",
          "title": "Zaman boyu geriyə yayılma",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: neyronu zaman boyu açın",
          "kind": "visualization"
        },
        {
          "id": "pytorch",
          "title": "PyTorch-da RNN qatları",
          "kind": "concept"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "recurrent-neuron",
        "recurrent-neural-network",
        "memory-cell",
        "backpropagation-through-time",
        "sequence-to-sequence"
      ],
      "mediaReferences": [
        "ch13.media.rnn-unrolled"
      ],
      "interactiveDemoReferences": [
        "rnn-unroll"
      ],
      "codeExampleIds": [],
      "quizId": "ch13.quiz.recurrent",
      "exerciseIds": [
        "ch13.ex.bptt"
      ],
      "resourceIds": [
        "res.pytorch-rnn"
      ]
    },
    {
      "id": "ch13.time-series",
      "slug": "time-series-forecasting",
      "title": "Zaman sırasının proqnozlaşdırılması",
      "description": "Metro sərnişinləri məlumat dəsti, trend və mövsümilik, sadəlövh proqnozlar, avtokorrelyasiya və ARMA/SARIMA modelləri.",
      "type": "visual-simulation",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "SARIMAX",
        "naive forecast",
        "ACF"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch13.recurrent"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch13.time-series.obj1",
          "text": "Zaman sırasının komponentlərini (trend, mövsümilik, küy) tanımaq",
          "level": "understand"
        },
        {
          "id": "ch13.time-series.obj2",
          "text": "Sadəlövh əsas modellər və SARIMA ilə müqayisə nöqtəsi qurmaq",
          "level": "apply"
        }
      ],
      "sections": [
        {
          "id": "data",
          "title": "Məlumat: metro sərnişinləri",
          "kind": "concept"
        },
        {
          "id": "baselines",
          "title": "Sadəlövh proqnozlar və metriklər",
          "kind": "concept"
        },
        {
          "id": "arma",
          "title": "ARMA modelləri ailəsi",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: əsas üsulların müqayisəsi",
          "kind": "visualization"
        },
        {
          "id": "python",
          "title": "Python: əsas modellər və SARIMA",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "time-series",
        "seasonality",
        "naive-forecasting",
        "differencing",
        "autoregressive-model",
        "arima"
      ],
      "interactiveDemoReferences": [
        "forecasting-baselines"
      ],
      "codeExampleIds": [
        "ch13.code.data",
        "ch13.code.baselines"
      ],
      "quizId": "ch13.quiz.time-series",
      "exerciseIds": [
        "ch13.ex.holiday-feature"
      ],
      "resourceIds": [
        "res.statsmodels-tsa",
        "res.fpp3"
      ]
    },
    {
      "id": "ch13.rnn-forecasting",
      "slug": "rnn-forecasting",
      "title": "RNN ilə proqnoz",
      "description": "Pəncərələrlə məlumatın hazırlanması, xətti model, sadə və dərin RNN, çoxdəyişənli proqnoz və əvvəlcədən məlum gələcək əlamətlər.",
      "type": "code-lab",
      "estimatedDuration": 50,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "windows",
        "deep RNN",
        "multivariate"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch13.time-series"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch13.rnn-forecasting.obj1",
          "text": "Zaman sırasından sızmasız təlim, validasiya və test pəncərələri yaratmaq",
          "level": "apply"
        },
        {
          "id": "ch13.rnn-forecasting.obj2",
          "text": "RNN-ləri əsas modellərlə ədalətli müqayisə etmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "preparing",
          "title": "Məlumatın hazırlanması",
          "kind": "step-by-step"
        },
        {
          "id": "models",
          "title": "Xətti model, sadə və dərin RNN",
          "kind": "concept"
        },
        {
          "id": "multivariate",
          "title": "Çoxdəyişənli proqnoz",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: 1 gün qabağa proqnoz",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "recurrent-neural-network",
        "time-series",
        "naive-forecasting"
      ],
      "codeExampleIds": [
        "ch13.code.rnn"
      ],
      "quizId": "ch13.quiz.rnn-forecasting",
      "exerciseIds": [
        "ch13.ex.dow-feature"
      ],
      "resourceIds": [
        "res.pytorch-rnn"
      ]
    },
    {
      "id": "ch13.multi-step",
      "slug": "multi-step-forecasting",
      "title": "Bir neçə addım qabağa proqnoz",
      "description": "Proqnozu təkrarlamaq, birbaşa çoxlu çıxış (ardıcıllıqdan-vektora) və ardıcıllıqdan-ardıcıllığa təlim; xətanın üfüqlə artması.",
      "type": "code-lab",
      "estimatedDuration": 40,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "seq2vec",
        "seq2seq",
        "horizon"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch13.rnn-forecasting"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch13.multi-step.obj1",
          "text": "Çox addımlı proqnozun üç strategiyasını izah etmək",
          "level": "understand"
        },
        {
          "id": "ch13.multi-step.obj2",
          "text": "Üfüq boyu xətanı ölçüb strategiyaları müqayisə etmək",
          "level": "analyze"
        }
      ],
      "sections": [
        {
          "id": "strategies",
          "title": "Üç strategiya",
          "kind": "concept"
        },
        {
          "id": "seq2seq",
          "title": "Ardıcıllıqdan-ardıcıllığa təlim",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: 14 gün qabağa",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "sequence-to-sequence",
        "time-series"
      ],
      "codeExampleIds": [
        "ch13.code.multistep"
      ],
      "quizId": "ch13.quiz.multi-step",
      "exerciseIds": [
        "ch13.ex.quantile"
      ],
      "resourceIds": [
        "res.pytorch-rnn",
        "res.fpp3"
      ]
    },
    {
      "id": "ch13.long-sequences",
      "slug": "long-sequences",
      "title": "Uzun ardıcıllıqlar: LSTM, GRU, WaveNet",
      "description": "Qeyri-sabit qradiyentlər və qısa yaddaş problemi; LSTM və GRU hüceyrələri, 1D konvolyusiyalar və genişlənmiş səbəbli konvolyusiyalar.",
      "type": "visual-simulation",
      "estimatedDuration": 65,
      "difficulty": "advanced",
      "status": "published",
      "tags": [
        "LSTM",
        "GRU",
        "Conv1d",
        "dilation"
      ],
      "prerequisites": [
        {
          "kind": "lesson",
          "lessonId": "ch13.multi-step"
        }
      ],
      "learningObjectives": [
        {
          "id": "ch13.long-sequences.obj1",
          "text": "LSTM qapılarının yaddaşı necə idarə etdiyini izah etmək",
          "level": "understand"
        },
        {
          "id": "ch13.long-sequences.obj2",
          "text": "Uzun ardıcıllıq üçün uyğun arxitektura seçmək",
          "level": "evaluate"
        }
      ],
      "sections": [
        {
          "id": "unstable",
          "title": "Qeyri-sabit qradiyentlər",
          "kind": "concept"
        },
        {
          "id": "lstm",
          "title": "LSTM hüceyrəsi",
          "kind": "math"
        },
        {
          "id": "gru",
          "title": "GRU hüceyrəsi",
          "kind": "math"
        },
        {
          "id": "simulation",
          "title": "Simulyasiya: LSTM yaddaşı",
          "kind": "visualization"
        },
        {
          "id": "conv",
          "title": "1D konvolyusiyalar və WaveNet",
          "kind": "concept"
        },
        {
          "id": "python",
          "title": "Python: arxitekturaların müqayisəsi",
          "kind": "python"
        },
        {
          "id": "summary",
          "title": "Xülasə",
          "kind": "summary"
        }
      ],
      "keyConcepts": [
        "lstm",
        "gru",
        "wavenet",
        "causal-convolution",
        "layer-normalization",
        "gradient-clipping"
      ],
      "interactiveDemoReferences": [
        "lstm-cell"
      ],
      "codeExampleIds": [
        "ch13.code.long"
      ],
      "quizId": "ch13.quiz.long-sequences",
      "exerciseIds": [
        "ch13.ex.copy-task"
      ],
      "resourceIds": [
        "res.pytorch-rnn"
      ]
    }
  ]
};
