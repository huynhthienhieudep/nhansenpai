
/* =====================================================
   GA CUỐI
   STORY ENGINE
   ===================================================== */

(function () {
  "use strict";

  const STORY = {

    /* =========================
       CHARACTER DATABASE
       ========================= */

    characters: {
      minh: {
        name: "Minh",
        color: "#d9e8ff"
      },
      linh: {
        name: "Linh",
        color: "#ffb8cf"
      },
      stranger: {
        name: "Người lạ",
        color: "#c9b5ff"
      },
      station: {
        name: "Giọng nói nhà ga",
        color: "#b8d8dc"
      }
    },

    /* =========================
       SCENE DATABASE
       ========================= */

    scenes: {

      /* ===== CHAPTER 1 ===== */

      start: {
        chapter: "Chương 1: Chuyến tàu cuối cùng",
        background: "station_night",
        character: "minh",
        speaker: "Minh",
        text:
          "23 giờ 47 phút. Cơn mưa vẫn chưa có dấu hiệu dừng lại. Tôi đứng trước nhà ga cũ, nhìn tấm bảng điện tử đã ngừng hoạt động từ nhiều năm trước.",
        next: "platform"
      },

      platform: {
        background: "platform",
        character: "minh",
        speaker: "Minh",
        text:
          "Tôi không hiểu tại sao mình lại đến đây. Trong túi áo là một tấm vé tàu không ghi ngày tháng. Nó được gửi đến nhà tôi vào sáng nay, cùng một dòng chữ: 'Đừng bỏ lỡ chuyến tàu cuối cùng.'",
        next: "announcement"
      },

      announcement: {
        background: "platform",
        character: "minh",
        speaker: "Minh",
        text:
          "Một tiếng chuông vang lên. Những chiếc loa cũ kỹ trên trần nhà bất ngờ phát ra âm thanh rè rè.",
        next: "announcement_voice"
      },

      announcement_voice: {
        background: "platform",
        character: "station",
        speaker: "Giọng nói nhà ga",
        text:
          "Chuyến tàu số 00. Chuyến cuối cùng trong ngày. Quý khách vui lòng chuẩn bị lên tàu.",
        next: "arrival"
      },

      arrival: {
        background: "train",
        character: "minh",
        speaker: "Minh",
        text:
          "Một đoàn tàu xuất hiện từ màn mưa. Không có tiếng còi, không có ánh đèn phía trước. Những cánh cửa mở ra, bên trong chỉ có ánh sáng vàng nhạt.",
        choices: [
          {
            id: "board",
            text: "Lên tàu.",
            next: "inside_train",
            effects: { courage: 1 }
          },
          {
            id: "inspect",
            text: "Kiểm tra tấm vé một lần nữa.",
            next: "ticket",
            effects: { curiosity: 1 }
          },
          {
            id: "leave",
            text: "Quay đầu rời khỏi nhà ga.",
            next: "leave_ending"
          }
        ]
      },

      ticket: {
        background: "platform",
        character: "minh",
        speaker: "Minh",
        text:
          "Ở mặt sau tấm vé, có một dòng chữ nhỏ mà trước đó tôi chưa từng nhìn thấy: 'Người nhận vé: Minh. Người đồng hành: Linh.'",
        next: "inside_train"
      },

      /* ===== CHAPTER 2 ===== */

      inside_train: {
        chapter: "Chương 2: Hành khách thứ hai",
        background: "train_inside",
        character: "minh",
        speaker: "Minh",
        text:
          "Bên trong đoàn tàu hoàn toàn vắng vẻ. Tôi bước qua những hàng ghế cũ. Ở cuối toa, một cô gái đang ngồi cạnh cửa sổ.",
        next: "meet_linh"
      },

      meet_linh: {
        background: "train_inside",
        character: "linh",
        speaker: "Linh",
        text:
          "Cậu đến muộn hơn mình nghĩ đấy.",
        next: "confused"
      },

      confused: {
        background: "train_inside",
        character: "minh",
        speaker: "Minh",
        text:
          "Xin lỗi, nhưng... chúng ta quen nhau sao?",
        next: "linh_answer"
      },

      linh_answer: {
        background: "train_inside",
        character: "linh",
        speaker: "Linh",
        text:
          "Cậu thật sự không nhớ mình à? Cũng phải thôi. Đã lâu lắm rồi kể từ lần cuối chúng ta gặp nhau.",
        choices: [
          {
            id: "ask_name",
            text: "Hỏi tên cô ấy.",
            next: "ask_name",
            effects: { curiosity: 1 }
          },
          {
            id: "ask_ticket",
            text: "Hỏi tại sao tên cô ấy có trên vé.",
            next: "ask_ticket",
            effects: { courage: 1 }
          },
          {
            id: "stay_silent",
            text: "Im lặng quan sát cô ấy.",
            next: "silence",
            effects: { intuition: 1 }
          }
        ]
      },

      ask_name: {
        background: "train_inside",
        character: "linh",
        speaker: "Linh",
        text:
          "Mình là Linh. Cậu từng hứa sẽ không quên cái tên này.",
        next: "memory"
      },

      ask_ticket: {
        background: "train_inside",
        character: "linh",
        speaker: "Linh",
        text:
          "Vì mình đã chờ cậu trên chuyến tàu này. Tấm vé đó đáng lẽ phải đến tay cậu từ rất lâu rồi.",
        next: "memory"
      },

      silence: {
        background: "train_inside",
        character: "linh",
        speaker: "Linh",
        text:
          "Cậu vẫn có thói quen quan sát người khác trước khi nói chuyện. Điều đó chẳng thay đổi chút nào.",
        next: "memory"
      },

      memory: {
        background: "window",
        character: "minh",
        speaker: "Minh",
        text:
          "Ngoài cửa sổ, cảnh vật không giống bất cứ nơi nào tôi từng đi qua. Những ngôi nhà trôi ngược về phía sau, nhưng đồng hồ trên tay tôi vẫn đứng yên ở 23 giờ 47 phút.",
        next: "question"
      },

      question: {
        background: "window",
        character: "minh",
        speaker: "Minh",
        text:
          "Tôi có rất nhiều câu hỏi. Nhưng có một điều khiến tôi lo lắng hơn tất cả: tại sao tôi không thể nhớ nổi cô gái trước mặt?",
        choices: [
          {
            id: "ask_past",
            text: "Chúng ta từng gặp nhau ở đâu?",
            next: "past"
          },
          {
            id: "ask_destination",
            text: "Chuyến tàu này đang đi đâu?",
            next: "destination"
          },
          {
            id: "ask_truth",
            text: "Rốt cuộc chuyện gì đang xảy ra?",
            next: "truth",
            effects: { courage: 1 }
          }
        ]
      },

      past: {
        background: "memory",
        character: "linh",
        speaker: "Linh",
        text:
          "Ở một nơi rất xa. Một ngày mưa. Cậu đã nói với mình rằng dù có chuyện gì xảy ra, chúng ta sẽ cùng trở về.",
        next: "chapter_three"
      },

      destination: {
        background: "window",
        character: "linh",
        speaker: "Linh",
        text:
          "Đến ga cuối. Nơi mọi người có thể tìm thấy điều mình đã đánh mất.",
        next: "chapter_three"
      },

      truth: {
        background: "train_inside",
        character: "linh",
        speaker: "Linh",
        text:
          "Cậu sẽ biết khi chúng ta đến nơi. Nhưng trước tiên, cậu phải nhớ lại điều đã xảy ra vào đêm hôm ấy.",
        next: "chapter_three"
      },

      /* ===== CHAPTER 3 ===== */

      chapter_three: {
        chapter: "Chương 3: Ký ức bị bỏ quên",
        background: "memory",
        character: "minh",
        speaker: "Minh",
        text:
          "Một tia sáng lóe lên ngoài cửa sổ. Trong khoảnh khắc, tôi nhìn thấy hình ảnh một con đường ngập nước, một chiếc ô màu đỏ và một người đang gọi tên mình.",
        next: "flashback"
      },

      flashback: {
        background: "memory",
        character: "linh",
        speaker: "Linh",
        text:
          "Minh, cậu có nhớ lời hứa của chúng ta không?",
        choices: [
          {
            id: "remember",
            text: "Mình sẽ cố nhớ.",
            next: "remember_scene",
            effects: { intuition: 1 }
          },
          {
            id: "deny",
            text: "Mình không nhớ gì cả.",
            next: "deny_scene"
          }
        ]
      },

      remember_scene: {
        background: "memory",
        character: "minh",
        speaker: "Minh",
        text:
          "Tôi bắt đầu nhớ ra một giọng nói. Một lời hứa được nói ra dưới cơn mưa năm ấy. Nhưng khuôn mặt người đối diện vẫn còn mờ nhạt.",
        next: "interruption"
      },

      deny_scene: {
        background: "memory",
        character: "linh",
        speaker: "Linh",
        text:
          "Không sao. Mình sẽ đợi. Chúng ta vẫn còn một chút thời gian.",
        next: "interruption"
      },

      interruption: {
        background: "train_inside",
        character: "station",
        speaker: "Giọng nói nhà ga",
        text:
          "Quý khách lưu ý. Chuyến tàu sắp đến ga cuối. Xin hãy chuẩn bị hành lý và lựa chọn điểm xuống.",
        next: "stranger_appears"
      },

      stranger_appears: {
        background: "train_dark",
        character: "stranger",
        speaker: "Người lạ",
        text:
          "Đừng tin cô ấy. Cô ấy không phải người duy nhất đang chờ cậu.",
        choices: [
          {
            id: "trust_linh",
            text: "Tin tưởng Linh.",
            next: "trust_linh_scene",
            effects: { trust: 1 }
          },
          {
            id: "listen_stranger",
            text: "Lắng nghe người lạ.",
            next: "stranger_scene",
            effects: { suspicion: 1 }
          },
          {
            id: "confront",
            text: "Yêu cầu người lạ giải thích.",
            next: "confront_scene",
            effects: { courage: 1 }
          }
        ]
      },

      trust_linh_scene: {
        background: "train_inside",
        character: "linh",
        speaker: "Linh",
        text:
          "Cảm ơn cậu. Mình biết cậu vẫn có thể tin mình.",
        next: "final_station"
      },

      stranger_scene: {
        background: "train_dark",
        character: "stranger",
        speaker: "Người lạ",
        text:
          "Cô ấy đang cố giữ cậu ở lại. Hãy nhớ rằng cậu không thể sửa chữa mọi chuyện bằng cách quay ngược thời gian.",
        next: "final_station"
      },

      confront_scene: {
        background: "train_dark",
        character: "stranger",
        speaker: "Người lạ",
        text:
          "Ta chỉ là một phần ký ức mà cậu đã cố chôn giấu. Khi đến ga cuối, cậu sẽ hiểu.",
        next: "final_station"
      },

      /* ===== FINAL CHAPTER ===== */

      final_station: {
        chapter: "Chương cuối: Ga cuối",
        background: "station_dawn",
        character: "minh",
        speaker: "Minh",
        text:
          "Đoàn tàu dừng lại. Trước mắt tôi là một nhà ga nhỏ, nằm giữa màn sương trắng. Trên bảng tên chỉ có một chữ: TRỞ VỀ.",
        next: "revelation"
      },

      revelation: {
        background: "station_dawn",
        character: "linh",
        speaker: "Linh",
        text:
          "Minh, chuyến tàu này không đưa chúng ta đến một nơi xa lạ. Nó đưa cậu trở về với ký ức về đêm chúng ta chia xa.",
        next: "revelation_two"
      },

      revelation_two: {
        background: "memory",
        character: "minh",
        speaker: "Minh",
        text:
          "Tôi nhớ rồi. Đêm mưa ấy, tôi và Linh đã cùng đứng ở nhà ga. Cô ấy phải chuyển đi vào sáng hôm sau. Chúng tôi đã hứa sẽ gặp lại nhau, nhưng tôi đã không thể đến.",
        next: "final_choice"
      },

      final_choice: {
        background: "station_dawn",
        character: "linh",
        speaker: "Linh",
        text:
          "Cậu đã nhớ ra rồi. Bây giờ, cậu có thể lựa chọn. Cậu muốn tiếp tục đi tìm quá khứ, hay bước tiếp về phía tương lai?",
        choices: [
          {
            id: "stay",
            text: "Ở lại nhà ga với Linh.",
            next: "ending_stay",
            condition: state => state.trust >= 1
          },
          {
            id: "return",
            text: "Trở về và tiếp tục cuộc sống.",
            next: "ending_return"
          },
          {
            id: "truth",
            text: "Hỏi Linh điều cô ấy thực sự mong muốn.",
            next: "ending_truth",
            condition: state => state.courage >= 1
          }
        ]
      },

      /* ===== ENDINGS ===== */

      ending_stay: {
        chapter: "Kết thúc: Một chuyến tàu vĩnh viễn",
        background: "station_dawn",
        character: "linh",
        speaker: "Linh",
        text:
          "Linh mỉm cười. Lần đầu tiên trong đêm, nhà ga trở nên ấm áp. Chúng tôi ngồi cạnh nhau, nhìn chuyến tàu rời khỏi sân ga. Không ai nói thêm điều gì. Có lẽ, đôi khi chỉ cần được gặp lại nhau đã là đủ.",
        ending: "Một chuyến tàu vĩnh viễn"
      },

      ending_return: {
        chapter: "Kết thúc: Bình minh mới",
        background: "station_dawn",
        character: "minh",
        speaker: "Minh",
        text:
          "Khi mở mắt, tôi thấy mình đang đứng trước một nhà ga bình thường. Trời đã sáng. Tấm vé trong túi áo biến mất. Nhưng lần này, tôi không còn sợ hãi khi nghĩ về quá khứ. Tôi bước ra khỏi nhà ga và bắt đầu một ngày mới.",
        ending: "Bình minh mới"
      },

      ending_truth: {
        chapter: "Kết thúc: Điều chưa từng nói",
        background: "station_dawn",
        character: "linh",
        speaker: "Linh",
        text:
          "Mình chỉ muốn cậu sống thật tốt. Không phải vì lời hứa ngày xưa, cũng không phải vì cảm giác có lỗi. Mình muốn cậu có thể nhớ về chúng ta mà không còn buồn nữa.",
        next: "ending_truth_two"
      },

      ending_truth_two: {
        chapter: "Kết thúc: Điều chưa từng nói",
        background: "station_dawn",
        character: "minh",
        speaker: "Minh",
        text:
          "Tôi gật đầu. Lần này, tôi đã hiểu. Có những chuyến tàu không được tạo ra để đưa ta trở lại. Chúng chỉ giúp ta tìm thấy can đảm để bước tiếp.",
        ending: "Điều chưa từng nói"
      },

      leave_ending: {
        chapter: "Kết thúc: Chuyến tàu bị bỏ lỡ",
        background: "station_night",
        character: "minh",
        speaker: "Minh",
        text:
          "Tôi rời khỏi nhà ga. Mưa vẫn rơi, nhưng tiếng còi tàu đã biến mất. Sáng hôm sau, tấm vé trong túi tôi chỉ còn là một mảnh giấy trắng. Có những câu trả lời, nếu không dám tìm kiếm, sẽ mãi mãi nằm lại phía sau.",
        ending: "Chuyến tàu bị bỏ lỡ"
      }

    }
  };


  /* =========================
     GAME STATE
     ========================= */

  let state = {
    currentScene: null,
    history: [],
    courage: 0,
    curiosity: 0,
    intuition: 0,
    trust: 0,
    suspicion: 0,
    finished: false,
    ending: null
  };


  /* =========================
     INTERNAL FUNCTIONS
     ========================= */

  function getScene(id) {
    return STORY.scenes[id] || null;
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getAvailableChoices(scene) {
    if (!scene || !scene.choices) return [];

    return scene.choices
      .filter(choice => {
        if (!choice.condition) return true;
        return choice.condition(state);
      })
      .map(choice => ({
        id: choice.id,
        text: choice.text
      }));
  }

  function enterScene(id) {
    const scene = getScene(id);

    if (!scene) {
      console.error("Story: Scene not found:", id);
      return null;
    }

    state.currentScene = id;
    state.history.push(id);

    state.finished = Boolean(scene.ending);
    state.ending = scene.ending || null;

    return getCurrentScene();
  }


  /* =========================
     PUBLIC API
     ========================= */

  function startGame() {
    state = {
      currentScene: null,
      history: [],
      courage: 0,
      curiosity: 0,
      intuition: 0,
      trust: 0,
      suspicion: 0,
      finished: false,
      ending: null
    };

    return enterScene("start");
  }

  function getCurrentScene() {
    const scene = getScene(state.currentScene);

    if (!scene) return null;

    return {
      id: state.currentScene,
      chapter: scene.chapter || null,
      background: scene.background || null,
      character: scene.character || null,
      speaker: scene.speaker || "",
      text: scene.text || "",
      choices: getAvailableChoices(scene),
      hasNext: Boolean(scene.next) && !scene.ending,
      finished: state.finished,
      ending: state.ending
    };
  }

  function makeChoice(choiceId) {
    const scene = getScene(state.currentScene);

    if (!scene || !scene.choices || state.finished) {
      return null;
    }

    const choice = scene.choices.find(
      item => item.id === choiceId
    );

    if (!choice) return null;

    if (choice.condition && !choice.condition(state)) {
      return null;
    }

    if (choice.effects) {
      Object.keys(choice.effects).forEach(key => {
        if (typeof state[key] === "number") {
          state[key] += choice.effects[key];
        }
      });
    }

    return enterScene(choice.next);
  }

  function advance() {
    const scene = getScene(state.currentScene);

    if (!scene || !scene.next || state.finished) {
      return null;
    }

    if (scene.choices && getAvailableChoices(scene).length > 0) {
      return null;
    }

    return enterScene(scene.next);
  }

  function getHistory() {
    return state.history.map(id => {
      const scene = getScene(id);

      return {
        id,
        speaker: scene.speaker || "",
        text: scene.text || ""
      };
    });
  }

  function getGameState() {
    return clone(state);
  }

  function getCharacter(id) {
    return STORY.characters[id] || null;
  }

  function getStoryInfo() {
    return {
      title: "GA CUỐI",
      subtitle: "Chuyến tàu không có trong lịch trình"
    };
  }


  /* =========================
     EXPOSE API
     ========================= */

  window.StoryEngine = {
    startGame,
    getCurrentScene,
    makeChoice,
    advance,
    getHistory,
    getGameState,
    getCharacter,
    getStoryInfo
  };

})();

