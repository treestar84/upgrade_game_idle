/**
 * 반지 속성 설정 파일
 * @author couy
 */

export const equiAttributeRing = {
  data(){
    return{
      quality: [{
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
      uniqueCategory: [{
        name: '진·마오마오 반지',
        des: '',
        iconSrc: './icons/U_ring02.png',
        entry: [{
            'valCoefficient': 1.2,
            'value': '11',
            'showVal': '+11',
            type: 'CRITDMG',
            'name': '치명타 피해'
          },{
            'valCoefficient': 0.5,
            'value': '11',
            'showVal': '+11',
            type: 'CRIT',
            'name': '치명타율'
          },{
            'valCoefficient': 0.7,
            'value': '11',
            'showVal': '+11',
            type: 'ATK',
            'name': '공격력'
          },]
      },{
        name: '사신 명함 반지',
        des: '',
        iconSrc: './icons/U_ring01.png',
        entry: [{
            'valCoefficient': 1.0,
            'value': '11',
            'showVal': '+11',
            type: 'CRITDMG',
            'name': '치명타 피해'
          },{
            'valCoefficient': 0.5,
            'value': '11',
            'showVal': '+11',
            type: 'CRIT',
            'name': '치명타율'
          },{
            'valCoefficient': 0.8,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          }]
      },{
        name: '선구자의 반지',
        des: '',
        iconSrc: './icons/U_ring03.png',
        entry: [{
            'valCoefficient': 1.0,
            'value': '11',
            'showVal': '+11',
            type: 'CRITDMG',
            'name': '치명타 피해'
          },{
            'valCoefficient': 0.5,
            'value': '11',
            'showVal': '+11',
            type: 'CRIT',
            'name': '치명타율'
          },{
            'valCoefficient': 0.7,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          }]
      },{
        name: '스사노오의 의지',
        des: '',
        iconSrc: './icons/U_ring04.png',
        entry: [{
            'valCoefficient': 1.6,
            'value': '11',
            'showVal': '+11',
            type: 'CRITDMG',
            'name': '치명타 피해'
          },{
            'valCoefficient': 1.1,
            'value': '11',
            'showVal': '+11',
            type: 'ATK',
            'name': '공격력'
          },]
      },{
        name: '츠쿠요미의 의지',
        des: '',
        iconSrc: './icons/U_ring05.png',
        entry: [{
            'valCoefficient': 1.5,
            'value': '11',
            'showVal': '+11',
            type: 'CRITDMG',
            'name': '치명타 피해'
          },{
            'valCoefficient': 1.2,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          }]
      },],
      category: [
        {
          name: '생명의 반지',
          des: '착용자의 체질을 강화하는 신비한 효능이 있다고 전해집니다.',
          iconSrc: './icons/Ac_9.png',
          entry: [{
            'valCoefficient': 1.1,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          }]
        },
        {
          name: '마오마오 반지',
          des: '냐옹냐옹 반지. 만져지지 못한 작은 발에 대한 원망이 깃들어 있습니다.',
          iconSrc: './icons/Ac_11.png',
          entry: [{
            'valCoefficient': 0.9,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          },{
            'valCoefficient': 0.3,
            'value': '11',
            'showVal': '+11',
            type: 'ATK',
            'name': '공격력'
          },{
            'valCoefficient': 0.8,
            'value': '11',
            'showVal': '+11',
            type: 'CRIT',
            'name': '치명타율'
          },]
        },
        {
          name: '어혼의 반지',
          des: '나와라, 카잔! 방황하는 모든 영혼을 흡수하라! —— 귀검사 존',
          iconSrc: './icons/Ac_10.png',
          entry: [{
            'valCoefficient': 0.7,
            'value': '11',
            'showVal': '+11',
            type: 'HP',
            'name': '생명력'
          },{
            'valCoefficient': 0.5,
            'value': '11',
            'showVal': '+11',
            type: 'ATK',
            'name': '공격력'
          },]
        },
      ],
      extraEntry: [{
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
      }]
    }
  },
  methods: {
  }
};
