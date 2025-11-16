/**
 * 무기 속성 설정 파일
 * @author couy
 */

export const equiAttributeWeapon = {
  data(){
    return {
      quality: [{
        name: '낡은',
        qualityCoefficient: 0.7,
        probability: '0.25',
        color: '#a1a1a1',
        extraEntryNum: 1,
      }, {
        name: '일반',
        qualityCoefficient: 1,
        probability: '0.55',
        color: '#fff', extraEntryNum: 2,
      }, {
        name: '영웅',
        qualityCoefficient: 1.5,
        probability: '0.15',
        color: '#ff00ff', extraEntryNum: 3,
      }, {
        name: '전설',
        qualityCoefficient: 2,
        probability: '0.05',
        color: '#f78918', extraEntryNum: 4,
      }, {
        name: '독특',
        qualityCoefficient: 2.2,
        probability: '0',
        color: '#ff0000', extraEntryNum: 5,
      }],
      uniqueCategory: [{
        name: '창세의 망명검',
        des: '선택받은 용사만이 이 검의 진정한 힘을 깨울 수 있습니다.',
        iconSrc: './icons/U_Sword01.png',
        entry: [{
          'valCoefficient': 1.8,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'CRIT',
          'valCoefficient': 1.5,
          'value': '8',
          'showVal': '+8%',
          'name': '치명타율'
        }, {
          'valCoefficient': 1.3,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }]
      }, {
        name: '무명의 검',
        des: '그 기원을 아는 이는 없습니다.',
        iconSrc: './icons/U_Sword02.png',
        entry: [{
          'valCoefficient': 2.7,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'CRIT',
          'valCoefficient': 2.5,
          'value': '8',
          'showVal': '+8%',
          'name': '치명타율'
        }]
      }, {
        name: '죽음의 칼날',
        des: '만물은 균형 속에서 태어나며, 원력이 깨지면 모든 것을 잃습니다.',
        iconSrc: './icons/U_Sword04.png',
        entry: [{
          'valCoefficient': 1.8,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'CRIT',
          'valCoefficient': 1.5,
          'value': '8',
          'showVal': '+8%',
          'name': '치명타율'
        }, {
          'valCoefficient': 1.3,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }]
      }, {
        name: '서리룡의 날카로운 검',
        des: '거센 눈보라와 차가운 마음이 모든 생각을 얼음꽃으로 바꿉니다.',
        iconSrc: './icons/U_Sword05.png',
        entry: [{
          'valCoefficient': 1.8,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'CRIT',
          'valCoefficient': 1.5,
          'value': '8',
          'showVal': '+8%',
          'name': '치명타율'
        }, {
          'valCoefficient': 1.3,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }]
      }, {
        name: '아가레스의 혈색 대검',
        des: '용맹과 무력이 하나 되어 어떤 역경에도 꺾이지 않으며, 몸이 죽어도 혼은 영웅으로 남습니다.',
        iconSrc: './icons/U_Sword03.png',
        entry: [{
          'valCoefficient': 1.8,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'CRIT',
          'valCoefficient': 1.5,
          'value': '8',
          'showVal': '+8%',
          'name': '치명타율'
        }, {
          'valCoefficient': 1.3,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }]
      }, {
        name: '신룡 나그린의 칼날',
        des: '신룡 나그린의 발톱으로 단조한 예리한 검입니다.',
        iconSrc: './icons/U_Sword06.png',
        entry: [{
          'valCoefficient': 2.8,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          'valCoefficient': 2.2,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }]
      }, {
        name: '마스터 모험가의 검',
        des: '마스터 모험가의 검',
        iconSrc: './icons/U_Sword07.png',
        entry: [{
          'valCoefficient': 2.4,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'HP',
          'valCoefficient': 1.8,
          'value': '8',
          'showVal': '8',
          'name': '생명력'
        }]
      }, {
        name: '육익 천사의 전투검',
        des: '육익 천사의 전투검',
        iconSrc: './icons/U_Sword08.png',
        entry: [{
          'valCoefficient': 2.6,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'DEF',
          'valCoefficient': 1.8,
          'value': '8',
          'showVal': '8',
          'name': '방어력'
        }]
      }, {
        name: '주주마루 츠네츠구',
        des: '자세한 내력은 알려지지 않았으며, 니치렌 상인이 소유했다고 전해집니다.',
        iconSrc: './icons/U_Sword09.png',
        entry: [{
          'valCoefficient': 3.9,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }]
      }, {
        name: '에수라이브스 군도',
        des: '',
        iconSrc: './icons/U_Sword10.png',
        entry: [{
          'valCoefficient': 1.9,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'DEF',
          'valCoefficient': 1.2,
          'value': '8',
          'showVal': '8',
          'name': '방어력'
        }, {
          type: 'BLOC',
          'valCoefficient': 1.2,
          'value': '8',
          'showVal': '8',
          'name': '막기'
        }]
      },],
      category: [{
        name: '옥암석 태도',
        des: '옥암석으로 제작된 태도로, 사용자의 잠재력을 폭발시킨다고 전해집니다.',
        iconSrc: './icons/W_Sword016.png',
        entry: [{
          'valCoefficient': 1.2,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'CRIT',
          'valCoefficient': 1.3,
          'value': '8',
          'showVal': '+8%',
          'name': '치명타율'
        }]
      },
      {
        name: '전사 장검',
        des: '6급 전사들이 사용하는 장검입니다.',
        iconSrc: './icons/W_Sword007.png',
        entry: [{
          'valCoefficient': 1.2,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'DEF',
          'valCoefficient': 0.5,
          'value': '8',
          'showVal': '8',
          'name': '방어력'
        }]
      },
      {
        name: '적류혈검',
        des: '사용자에게 생명력을 불어넣는 듯합니다.',
        iconSrc: './icons/W_Sword019.png',
        entry: [{
          'valCoefficient': 1.3,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'HP',
          'valCoefficient': 1.1,
          'value': '8',
          'showVal': '8',
          'name': '생명력'
        }]
      },
      {
        name: '일반 장검',
        des: '투박하지만 강력한 공격력 하나만이 장점인 장검입니다.',
        iconSrc: './icons/W_Sword001.png',
        entry: [{
          'valCoefficient': 1.7,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }]
      }
        ,
      {
        name: '자염파 검',
        des: '전설의 광전사가 가장 사랑한 검입니다.',
        iconSrc: './icons/W_Sword021.png',
        entry: [{
          'valCoefficient': 1.7,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }]
      },
      {
        name: '마오마오의 발톱',
        des: '이게? 이것도 무기라고?',
        iconSrc: './icons/W_Fist003.png',
        entry: [{
          'valCoefficient': 2,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          type: 'CRIT',
          'valCoefficient': 0.7,
          'value': '8',
          'showVal': '+8%',
          'name': '치명타율'
        }]
      },
      {
        name: '빙결의 칼날',
        des: '칼날이 얼음으로 뒤덮여 있어 닿는 적마다 얼어붙습니다.',
        iconSrc: './icons/W_Sword018.png',
        entry: [{
          'valCoefficient': 1.4,
          'value': '11',
          'showVal': '+11',
          type: 'ATK',
          'name': '공격력'
        }, {
          'valCoefficient': 1.3,
          'value': '11',
          'showVal': '+11',
          type: 'CRITDMG',
          'name': '치명타 피해'
        }]
      }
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
      }, {
        'value': '11%',
        'showVal': '+11%',
        type: 'ATKPERCENT',
        'name': '공격력'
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
      },]
    }
  },
  methods: {
  }
};
