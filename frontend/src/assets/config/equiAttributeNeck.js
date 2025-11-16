/**
 * 목걸이 속성 설정 파일
 * @author couy
 */

export const equiAttributeNeck = {
  data(){
    return{
      qualityNeck: [{
        name: '낡은',
        qualityCoefficient: 0.6,
        probability: '0.25',
        color: '#a1a1a1',
        extraEntryNum: 1,
      }, {
        name: '일반',
        qualityCoefficient: 0.9,
        probability: '0.55',
        color: '#fff', extraEntryNum: 2,
      }, {
        name: '영웅',
        qualityCoefficient: 1.3,
        probability: '0.15',
        color: '#ff00ff', extraEntryNum: 3,
      }, {
        name: '전설',
        qualityCoefficient: 1.6,
        probability: '0.05',
        color: '#f78918', extraEntryNum: 4,
      }, {
        name: '독특',
        qualityCoefficient: 2,
        probability: '0',
        color: '#ff0000', extraEntryNum: 5,
      }],
      extraEntryNeck: [{
        'value': '11',
        'showVal': '+11',
        type: 'ATK',
        'name': '공격력'
      }, {
        type: 'HP',
        'value': '20',
        'showVal': '+20',
        'name': '생명력'
      }, {
        type: 'DEF',
        'value': '8',
        'showVal': '+8%',
        'name': '방어력'
      }, {
        'value': '11%',
        'showVal': '+11%',
        type: 'DEFPERCENT',
        'name': '방어력'
      }, {
        'value': '11%',
        'showVal': '+11%',
        type: 'HPPERCENT',
        'name': '생명력'
      },],
      uniqueCategoryNeck: [{
        name: '십자단 강마 목걸이',
        des: '',
        iconSrc: './icons/U_neck01.png',
        entry: [{
          'valCoefficient': 0.7,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          'valCoefficient': 0.8,
          'value': '11',
          'showVal': '+11',
          type: 'HP',
          'name': '생명력'
        }, {
          'valCoefficient': 0.9,
          'value': '11',
          'showVal': '+11',
          type: 'DEF',
          'name': '방어력'
        }]
      }, {
        name: '진화한 흑룡왕 목걸이',
        des: '',
        iconSrc: './icons/U_neck02.png',
        entry: [{
          'valCoefficient': 1.0,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }, {
          'valCoefficient': 0.5,
          'value': '11',
          'showVal': '+11',
          type: 'CRIT',
          'name': '치명타율'
        }, {
          'valCoefficient': 0.8,
          'value': '11',
          'showVal': '+11',
          type: 'HP',
          'name': '생명력'
        }]
      }, {
        name: '위대한 솔로 회원의 목걸이',
        des: '멋지고 당당하다! 이 목걸이만 있으면 평생 솔로여도 외롭지 않을 거라 믿는다.',
        iconSrc: './icons/U_neck03.png',
        entry: [{
          'valCoefficient': 1.0,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }, {
          'valCoefficient': 1.2,
          'value': '11',
          'showVal': '+11',
          type: 'BLOC',
          'name': '막기'
        }, {
          'valCoefficient': 0.7,
          'value': '11',
          'showVal': '+11',
          type: 'HP',
          'name': '생명력'
        }]
      }, {
        name: '마족의 날개 장식',
        des: '이 장식을 통해 무엇을 볼 수 있을까요?',
        iconSrc: './icons/U_neck04.png',
        entry: [{
          'valCoefficient': 1.6,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }, {
          'valCoefficient': 1.6,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        },]
      }, {
        name: '이파야의 목걸이',
        des: '',
        iconSrc: './icons/U_neck05.png',
        entry: [{
          'valCoefficient': 0.9,
          'value': '11',
          'showVal': '+11',
          type: 'BLOC',
          'name': '막기'
        }, {
          'valCoefficient': 0.9,
          'value': '11',
          'showVal': '+11',
          type: 'DEF',
          'name': '방어력'
        }, {
          'valCoefficient': 1.3,
          'value': '11',
          'showVal': '+11',
          type: 'HP',
          'name': '생명력'
        }]
      }],
      categoryNeck: [
        {
          name: '십자군 목걸이',
          des: '십자군이 착용하던 목걸이입니다.',
          iconSrc: './icons/Ac_1.png',
          entry: [{
            'valCoefficient': 0.9,
            'value': '11',
            'showVal': '+11',
            type: 'DEF',
            'name': '방어력'
          }, {
            'valCoefficient': 0.5,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          },{
          'valCoefficient': 0.6,
          'value': '11',
          'showVal': '+11',
          type: 'BLOC',
          'name': '막기'
        }]
        },
        {
          name: '빙룡의 서릿발',
          des: '빙룡의 냉기가 깃든 목걸이입니다.',
          iconSrc: './icons/Ac_7.png',
          entry: [{
            'valCoefficient': 0.75,
            'value': '11',
            'showVal': '+11',
            type: 'CRITDMG',
            'name': '치명타 피해'
          }, {
            'valCoefficient': 0.5,
            'value': '11',
            'showVal': '+11',
            type: 'CRIT',
            'name': '치명타율'
          }, {
            'valCoefficient': 0.5,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          }]
        },
        {
          name: '은혼의 눈',
          des: '모든 것을 꿰뚫어 보는 은빛 눈동자.',
          iconSrc: './icons/Ac_5.png',
          entry: [{
            'valCoefficient': 1.1,
            'value': '11',
            'showVal': '+11',
            type: 'CRIT',
            'name': '치명타율'
          }, {
            'valCoefficient': 0.5,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          }, {
          'valCoefficient': 0.6,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }]
        }
      ],
      extraEntryNeck: [{
        'value': '11',
        'showVal': '+11',
        type: 'ATK',
        'name': '공격력'
      }, {
        type: 'CRIT',
        'value': '8',
        'showVal': '+8%',
        'name': '치명타율'
      }, {
        type: 'CRITDMG',
        'value': '20',
        'showVal': '+20%',
        'name': '치명타 피해'
      }, {
        type: 'HP',
        'value': '20',
        'showVal': '+20',
        'name': '생명력'
      }, {
        type: 'DEF',
        'value': '8',
        'showVal': '+8%',
        'name': '방어력'
      }, {
        'value': '11%',
        'showVal': '+11%',
        type: 'BLOC',
        'name': '막기'
      }]
    }
  },
  methods: {
  }
};
