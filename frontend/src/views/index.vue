<template>
  <div class="main" @contextmenu.prevent="contextmenu($event)">
    <div class="user-status">

      <cTooltip placement="bottom">
        <template v-slot:content>
          <div class="lv">
            <div class="value">
              <span>lv {{playerLv}}</span>
              <span style="font-size:0.16rem">환생 횟수: {{$store.state.reincarnation.count}}</span>
              <span style="font-size:0.16rem; color:#ffd700; margin-left:0.1rem">{{$store.state.currentRecord.nickname}}</span>
            </div>
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 현재 플레이어 레벨 및 환생 횟수</p>
          <p class="info">* 보스 전투에서 승리하면 레벨 상승</p>
          <p class="info">* 레벨 30 이상일 때 환생하여 더 강한 초기 능력치 획득</p>
        </template>

      </cTooltip>

      <cTooltip placement="bottom">
        <template v-slot:content>
          <div class="hp">
            <img src="../assets/icons/S_Holy01.png" alt="">
            <div class="value" :style="{fontSize:attribute.MAXHP.value>=100000000?'.20rem':'.26rem'}">
              {{attribute.CURHP.value}}/{{attribute.MAXHP.value}}
            </div>
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 현재 생명력/최대 생명력</p>
          <p class="info">* 매초 최대 생명력의 2% 회복</p>
        </template>

      </cTooltip>

      <!-- <cTooltip placement="bottom">
        <template v-slot:content>
        </template>
        <template v-slot:tip>
          <p class="info">* </p>
        </template>
      </cTooltip> -->

      <div class="other">
        <cTooltip placement="bottom">
          <template v-slot:content>
            <div class="item" title="공격력">
              <img src="../assets/icons/ATK.png" alt="">
              <div class="value" :style="{fontSize:attribute.ATK.value>=100000?'.18rem':'.23rem'}">
                {{attribute.ATK.value}}
              </div>
            </div>
          </template>
          <template v-slot:tip>
            <p class="info">* 캐릭터 공격력</p>
          </template>
        </cTooltip>

        <cTooltip placement="bottom">
          <template v-slot:content>
            <div class="item">
              <img src="../assets/icons/CRIT.png" alt="">
              <div class="value">
                {{attribute.CRIT.value}}%
              </div>
            </div>
          </template>
          <template v-slot:tip>
            <p class="info">* 현재 치명타율</p>
          </template>
        </cTooltip>

        <cTooltip placement="bottom">
          <template v-slot:content>
            <div class="item">
              <img src="../assets/icons/CRITDMG.png" alt="">
              <div class="value">
                {{attribute.CRITDMG.value}}%
              </div>
            </div>
          </template>
          <template v-slot:tip>
            <p class="info">* 치명타 피해 기본값 150%</p>
          </template>
        </cTooltip>

        <cTooltip placement="bottom">
          <template v-slot:content>
            <div class="item">
              <img src="../assets/icons/icon_11.png" alt="">
              <div class="value" :style="{fontSize:attribute.DEF.value>=100000?'.18rem':'.23rem'}">
                {{attribute.DEF.value}} <span style="font-size:.12rem;">({{((1-attribute.REDUCDMG)*100).toFixed(2)}}%)</span>
              </div>
            </div>
          </template>
          <template v-slot:tip>
            <p class="info">* 캐릭터 방어력 및 계산된 피해 감소율</p>
            <p class="info">* 피해 감소율은 비선형으로 계산되며, 방어력이 높을수록 효율 감소</p>
            <p class="info">* 근사값으로 표시, 실제로 100% 피해 감소 불가능</p>
          </template>
        </cTooltip>

        <!-- <cTooltip placement="bottom">
          <template v-slot:content>
            <div class="item">
              <img src="../assets/icons/S_EVA.png" alt="">
              <div class="value">
                {{attribute.EVA.showValue}}
              </div>
            </div>
          </template>
          <template v-slot:tip>
            <p class="info">* 캐릭터 회피 확률</p>
            <p class="info">* 회피 확률은 비선형 공식으로 계산됩니다</p>
            <p class="info">* 여러 회피 효과는 서로 곱연산으로 누적됩니다</p>
          </template>
        </cTooltip> -->

        <cTooltip placement="bottom">
          <template v-slot:content>
            <div class="item">
              <img src="../assets/icons/S_BLOC.png" alt="">
              <div class="value" :style="{fontSize:attribute.BLOC.value>=100000?'.18rem':'.23rem'}">
                {{attribute.BLOC.value}}
              </div>
            </div>
          </template>
          <template v-slot:tip>
            <p class="info">* 캐릭터 막기 능력치</p>
            <p class="info">* 방어력 계산 후 막기 피해를 반영해 최종 피해를 결정합니다</p>
          </template>
        </cTooltip>

      </div>
    </div>
    <div class="user-item">
      <div class="uii">
        <cTooltip placement="bottom">
          <template v-slot:content>
            <div class="gold" v-if="attribute.DPS" :style="{fontSize:attribute.DPS>=10000?'.18rem':'.22rem'}">DPS:
              <span :style="{fontSize:attribute.DPS>=10000?'.18rem':'.22rem'}">{{(attribute.DPS).toFixed(2)}}</span>
            </div>
          </template>
          <template v-slot:tip>
            <p class="info">* DPS: 초당 캐릭터 피해량</p>
            <p class="info">* 이는 피해 수치일 뿐 방어 능력치는 포함하지 않으므로 전투력 평가의 참고 자료입니다</p>
          </template>
        </cTooltip>
        <cTooltip placement="bottom">
          <template v-slot:content>
            <div class="gold" :style="{fontSize:userGold>=1000000?'.18rem':'.22rem'}">골드: <span :style="{fontSize:userGold>=1000000?'.14rem':'.16rem'}">{{(userGold || 0).toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,')}}</span></div>
          </template>
          <template v-slot:tip>
            <p class="info">* 보유 골드 수량</p>
            <p class="info">* 여기서는 돈이 전부입니다</p>
          </template>
        </cTooltip>

      </div>

      <div class="weapon" @mouseover="showItemInfo($event,'weapon',playerWeapon,false)" @mouseleave="closeItemInfo">
        <div class="title" v-if="playerWeapon">
          <div class='icon' :class="{'red-flash':playerWeapon.enchantlvl>=13,unique:playerWeapon.quality.name=='독특'}" :style="{'box-shadow':'inset 0 0 7px 2px '+playerWeapon.quality.color}">
            <img :src="playerWeapon.type.iconSrc" alt="">
          </div>
          <div class='name' :style="{color:playerWeapon.quality.color}">{{playerWeapon.type.name}} {{playerWeapon.enchantlvl?'(+'+playerWeapon.enchantlvl+')':''}}</div>
        </div>
      </div>
      <div class="armor" @mouseover="showItemInfo($event,'armor',playerArmor,false)" @mouseleave="closeItemInfo">
        <div class="title" v-if="playerArmor">
          <div class='icon' :class="{'red-flash':playerArmor.enchantlvl>=13,unique:playerArmor.quality.name=='독특'}" :style="{'box-shadow':'inset 0 0 7px 2px  '+playerArmor.quality.color}">
            <img :src="playerArmor.type.iconSrc" alt="">
          </div>
          <div class='name' :style="{color:playerArmor.quality.color}">{{playerArmor.type.name}} {{playerArmor.enchantlvl?'(+'+playerArmor.enchantlvl+')':''}}</div>
        </div>
      </div>
      <div class="neck" @mouseover="showItemInfo($event,'neck',playerNeck,false)" @mouseleave="closeItemInfo">
        <div class="title" v-if="playerNeck">
          <div class='icon' :class="{'red-flash':playerNeck.enchantlvl>=13,unique:playerNeck.quality.name=='독특'}" :style="{'box-shadow':'inset 0 0 7px 2px '+playerNeck.quality.color}">
            <img :src="playerNeck.type.iconSrc" alt="">
          </div>
          <div class='name' :style="{color:playerNeck.quality.color}">{{playerNeck.type.name}} {{playerNeck.enchantlvl?'(+'+playerNeck.enchantlvl+')':''}}</div>
        </div>
      </div>
      <div class="ring" @mouseover="showItemInfo($event,'ring',playerRing,false)" @mouseleave="closeItemInfo">
        <div class="title" v-if="playerRing">
          <div class='icon' :class="{'red-flash':playerRing.enchantlvl>=13,unique:playerRing.quality.name=='독특'}" :style="{'box-shadow':'inset 0 0 7px 2px '+playerRing.quality.color}">
            <img :src="playerRing.type.iconSrc" alt="">
          </div>
          <div class='name' :style="{color:playerRing.quality.color}">{{playerRing.type.name}} {{playerRing.enchantlvl?'(+'+playerRing.enchantlvl+')':''}}</div>
        </div>
      </div>
    </div>
    <div class="sys-info">
      <div class="clear" @click="clearSysInfo">정보 제거</div>
      <div id='sysInfo'>
        <div class="info warning" :class="{warning:v.type=='warning',battle:v.type=='battle',win:v.type=='win',trophy:v.type=='trophy',}" v-for="(v,k) in sysInfo" :key="k">시스템<i style="font-size:.12rem" v-if="v.time">({{v.time}})</i>：
          <span>{{v.msg}}</span>
          <a v-if="v.equip" v-for="(o,p) in v.equip" :key="p" :style="{color:o.quality.color}" @mouseover="showItemInfo($event,o.itemType,o)" @mouseleave="closeItemInfo"><span v-if="o.quality.name=='독특'">희귀 드롭: </span>{{o.type.name}}</a>
        </div>
      </div>
    </div>
    <div class="map">
      <div class="plan" v-show='inDungeons'>
        <dungeons></dungeons>
        <div class="eventEnd button" @click='eventEnd'>도전 종료</div>
      </div>
      <div class="dungeons-Info" v-if="dungeons&&!inDungeons">
        <i class="dungeons-re" v-if="dungeons.type=='endless'" @click="resetEndlessLv"></i>
        <i class="dungeons-close" @click="closeDungeonsInfo"></i>
        <div class="dungeons-title" v-if="dungeons.type=='endless'">현재 던전: 무한</div>
        <div class="dungeons-title" v-else>현재 던전: lv{{dungeons.lv}}_{{dungeons.difficultyName}}</div>
        <div class="jjj">
          <div class="dungeons-dps" v-if="dungeons.type=='endless'">권장 DPS: ???</div>
          <div class="dungeons-dps" v-else>권장 DPS: {{dungeons.needDPS}}</div>
          <div class="dungeons-lv" v-if="dungeons.type=='endless'">무한 층수: {{dungeons.lv}}</div>
          <div class="dungeons-lv" v-else>던전 레벨: {{dungeons.lv}}</div>
        </div>
        <div class="jjj">
          <div class="dungeons-difficulty">현재 던전 난이도: {{dungeons.difficultyName}}</div>
        </div>
        <div class="info" v-if="dungeons.type=='endless'">
          <p>- 무한 난이도는 대략 층수×5의 매우 어려움 던전 난이도</p>
          <p>- 무한 모드에서는 골드만 획득 가능하며 장비는 드롭되지 않음</p>
          <p>- 무한 모드 도전 성공 시 체력 전체 회복</p>
        </div>
        <div class="info" v-else>
          <p>- 던전 난이도는 보통, 어려움, 매우 어려움으로 구분</p>
          <p>- 난이도가 높을수록 장비 드롭률 상승</p>
          <p>- 어려움, 매우 어려움은 1회만 도전 가능</p>
          <p>- 어려움, 매우 어려움에서 세트 장비 출현 가능 (다음 버전 추가)</p>
        </div>
        <div class="handle">
          <div v-if="dungeons.type!='endless'">
            <p v-if="dungeons.difficulty==1"><input type="checkbox" name="" v-model="reChallenge"> 반복 도전</p>
          </div>
          <div class="handle-column" style="display:flex;flex-direction:column" v-else>
            <p><input type="checkbox" name="" v-model="upEChallenge"> 상향 도전</p>
            <p><input type="checkbox" name="" v-model="reEChallenge"> 반복 도전</p>
          </div>
          <div class="dungeons-btn" @click="eventBegin()">도전 시작</div>
        </div>
      </div>
      <div class="event-icon" :class="{'low-level':v.difficulty==1,'h-level':v.difficulty==2,'boss':v.difficulty==3}" v-for="(v,k) in dungeonsArr" :key="k" @click="showDungeonsInfo(k)" v-show='!inDungeons' :style="{top: v.top,left: v.left}">
        <i class="icon-image"></i>
        <span>lv{{v.lv}}</span>
      </div>
      <div class="event-icon endless" v-if="endlessLv&&playerLv>=10" @click="showEndlessDungeonsInfo()" v-show='!inDungeons' style="top: 6%;left: 16%;"><i class="icon-image"></i><span>무한</span></div>
    </div>
    <div class="menu">

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" @click="openMenuPanel('backpack')">
            <img src="../assets/icons/menu/quest_icon_02.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 배낭</p>
        </template>
      </cTooltip>

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" @click="openMenuPanel('shop')">
            <img src="../assets/icons/menu/quest_icon_03.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 상점</p>
        </template>
      </cTooltip>

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" @click="createdDungeons()">
            <img src="../assets/icons/menu/refresh_de.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 현재 월드 던전 새로고침</p>
          <p class="info">* 새로고침은 30초 간격</p>
          <p class="info">* 새로고침 시 낮은 확률로 고난이도 던전 동시 출현</p>
          <p class="info">* 새로고침 규칙 [lv-5, lv+6]</p>
        </template>
      </cTooltip>

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" @click="openMenuPanel('rein')">
            <img src="../assets/icons/menu/quest_icon_00.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 캐릭터 환생 메뉴</p>
          <p class="info">* 진행이 막혔나요? 환생으로 기본 능력치 상승</p>
        </template>
      </cTooltip>

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" @click="openMenuPanel('leaderboard')">
            <img src="../assets/icons/menu/quest_icon_07.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 전체 랭킹</p>
          <p class="info">* 모든 플레이어의 순위 확인</p>
        </template>
      </cTooltip>

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" @click="saveGame">
            <img src="../assets/icons/menu/icon_save.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 게임 저장</p>
        </template>
      </cTooltip>

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" @click="exportSavedata">
            <img src="../assets/icons/menu/icon-export.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 게임 세이브 내보내기</p>
        </template>
      </cTooltip>

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" @click="importSaveDataPanelOpened =true">
            <img src="../assets/icons/menu/icon-import.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* 게임 세이브 불러오기</p>
        </template>
      </cTooltip>

      <cTooltip :placement="'top'">
        <template v-slot:content>
          <div class="Backpack" v-if="GMmodel" @click="GMOpened = true">
            <img src="../assets/icons/menu/icon_85.png" alt="">
          </div>
        </template>
        <template v-slot:tip>
          <p class="info">* GM 모드</p>
        </template>
      </cTooltip>

    </div>
    <div class="dialog" :style='itemDialogStyle'>
      <weaponPanel :item="weapon" v-show="weaponShow"></weaponPanel>
      <weaponPanel :item="playerWeapon" v-show="weaponShow&&needComparison"></weaponPanel>
      <armorPanel :item="armor" v-show="armorShow"></armorPanel>
      <armorPanel :item="playerArmor" v-show="armorShow&&needComparison"></armorPanel>
      <ringPanel :item="ring" v-show="ringShow"></ringPanel>
      <ringPanel :item="playerRing" v-show="ringShow&&needComparison"></ringPanel>
      <neckPanel :item="neck" v-show="neckShow"></neckPanel>
      <neckPanel :item="playerNeck" v-show="neckShow&&needComparison"></neckPanel>
      <div class="item-close" @click="closeItemInfo" v-if="(armorShow||ringShow||weaponShow||neckShow)&&needComparison&&operatorSchemaIsMobile">
        비교 닫기
      </div>
    </div>
    <div class="dialog-backpackPanel" v-show="backpackPanelOpened">
      <div class="title">
        <span>배낭</span>
        <i class="close" @click="closePanel"></i>
      </div>
      <backpackPanel></backpackPanel>
    </div>
    <div class="dialog-backpackPanel" v-show="shopPanelOpened">
      <div class="title">
        <span>장비 상점</span>
        <i class="close" @click="closePanel"></i>
      </div>
      <shopPanel></shopPanel>
    </div>
    <div class="dialog-backpackPanel" v-if="reinPanelOpened">
      <div class="title">
        <span>캐릭터 환생</span>
        <i class="close" @click="closePanel"></i>
      </div>
      <reinPanel></reinPanel>
    </div>
    <div class="dialog-backpackPanel" v-show="strengthenEquipmentPanelOpened">
      <div class="title">
        <span>장비 강화</span>
        <i class="close" @click="closePanel"></i>
      </div>
      <strengthenEquipment></strengthenEquipment>
    </div>
    <div class="dialog-backpackPanel" v-show="exportSaveDataPanelOpened">
      <div class="title">
        <span>세이브 내보내기</span>
        <i class="close" @click="closePanel"></i>
      </div>
      <div class="body"><textarea id="imSavedata" class="savedata-textarea" v-model="saveDateString"></textarea></div>

      <div class="footer">
        <div class="button" @click="copySavaData">클립보드에 복사</div>
      </div>
    </div>
    <div class="dialog-backpackPanel" v-show="importSaveDataPanelOpened">
      <div class="title">
        <span>세이브 불러오기</span>
        <i class="close" @click="closePanel"></i>
      </div>
      <div class="body">
        <span class="prompt-message">* 모바일 사용자는 길게 눌러도 붙여넣기가 안 되면 입력기 클립보드 기능 사용</span>
        <textarea id="exSavadata" class="savedata-textarea" @focus="saveDateString = ''" v-model="saveDateString" placeholder="먼저 세이브 데이터를 입력하세요"></textarea></div>
      <div class="footer">
        <div class="button" @click="importSaveData">불러오기</div>
      </div>
    </div>
    <div class="dialog-backpackPanel gm-panel" v-if="GMOpened">
      <div class="title">
        <span>GM 패널</span>
        <i class="close" @click="closePanel"></i>
      </div>
      <div class="content">
        <div class="body">
          <span class="prompt-message">* 지정된 레벨과 등급의 장비 세트 랜덤 생성</span>
          레벨:<input v-model="GMEquipLv" type="number" placeholder="장비 레벨 1~110">
          희귀도：<input v-model="GMEquipQu" type="number" placeholder="장비 등급 0~4">
          골드 추가：<input v-model="GMGold" type="number" placeholder="골드 추가">
          플레이어 레벨：<input v-model="GMPlayerLv" type="number" placeholder="플레이어 레벨：">
          <div class="button" @click="createGMEquip">확인</div>
        </div>
      </div>
    </div>
    <extras></extras>
    <qa></qa>
    <setting></setting>
    <character-name-modal :show="showCharacterNameModal" @confirm="onCharacterNameConfirm"></character-name-modal>
    <leaderboard-panel :show="leaderboardPanelOpened" @close="leaderboardPanelOpened = false"></leaderboard-panel>
  </div>
</template>
<script>
import weaponPanel from './component/weaponPanel'
import armorPanel from './component/armorPanel'
import ringPanel from './component/ringPanel'
import neckPanel from './component/neckPanel'
import backpackPanel from './component/backpackPanel'
import shopPanel from './component/shopPanel'
import reinPanel from './component/reincarnationPanel'
import strengthenEquipment from './component/strengthenEquipment'
import dungeons from './component/dungeons'
import extras from './component/extras'
import setting from './component/setting'
import qa from './component/qa'
import cTooltip from './uiComponent/tooltip'
import characterNameModal from './uiComponent/characterNameModal'
import leaderboardPanel from './component/leaderboardPanel'
import { assist } from '../assets/js/assist';
import { Base64 } from 'js-base64';
import handle from '../assets/js/handle'
import { submitScore } from '../api/leaderboard'
export default {
  name: "index",
  mixins: [assist],
  data() {
    return {
      GMmodel: false,
      time: '00:00:00',
      sysInfo: {},
      weaponShow: false,
      armorShow: false,
      ringShow: false,
      neckShow: false,
      equiShow: false,
      autoHealthRecovery: '',
      weapon: {},
      inDungeons: false,  // 던전 진행 여부
      reChallenge: false,
      upEChallenge: false,
      reEChallenge: false,
      dungeons: '',
      dungeonsArr: [],
      dungeonsTime: '', // 던전 새로고침 타이머
      dungeonsTimeO: 30, // 던전 새로고침 간격(초)
      ring: {},
      neck: {},
      armor: {},
      backpackPanelOpened: false,
      reinPanelOpened: false,
      shopPanelOpened: false,
      leaderboardPanelOpened: false,
      importSaveDataPanelOpened: false,
      exportSaveDataPanelOpened: false,
      strengthenEquipmentPanelOpened: false,
      itemDialogStyle: {},
      GMEquipLv: 110,
      GMEquipQu: 4,
      GMGold: 10000000,
      GMPlayerLv: 1,
      GMOpened: false,
      needComparison: true,
      saveData: {},
      saveDateString: '',
      debounceTime: {},  // 디바운스 타이머
      showCharacterNameModal: false,  // 캐릭터 이름 입력 모달 표시 여부
    };
  },
  components: { weaponPanel, armorPanel, ringPanel, neckPanel, dungeons, backpackPanel, shopPanel, cTooltip, characterNameModal, leaderboardPanel, strengthenEquipment, extras, qa, setting, reinPanel },
  created() {
    // 창 크기 대응
    window.onresize = () => {
      if (this.debounceTime) {
        clearTimeout(this.debounceTime);
      }
      this.debounceTime = setTimeout(() => {
        this.debounceTime = null;
        this.initial()
      }, 200);

    };
    this.initial()

    // 캐릭터 이름 확인
    this.checkCharacterName()

    // 브라우저가 백그라운드 상태인지 감지
    document.addEventListener("visibilitychange", e => {
      this.windowVisibilitychange()
    });

  },
  mounted() {
    // 자동 회복
    this.autoHealthRecovery = setInterval(() => {
      this.$store.commit('set_player_curhp', this.healthRecoverySpeed * (this.attribute.MAXHP.value / 50))
    }, 1000)


    // 자동 저장
    setInterval(() => {
      this.saveGame()
    }, 5 * 60 * 1000)

    // 자동 기록 제출 (30초마다 기록 갱신 확인)
    setInterval(() => {
      this.submitRecordIfUpdated()
    }, 30 * 1000)

    this.sysInfo = this.$store.state.sysInfo
    this.weapon = this.playerWeapon
    this.armor = this.playerArmor
    this.ring = this.playerRing
    this.neck = this.playerNeck

    //TODO: 장비 비교가 표시되지 않는 문제를 임시로 해결하기 위한 재장착
    {
      this.$store.commit('set_player_ring', this.$deepCopy(this.playerRing))
      this.$store.commit('set_player_weapon', this.$deepCopy(this.playerWeapon))
      this.$store.commit('set_player_armor', this.$deepCopy(this.playerArmor))
      this.$store.commit('set_player_neck', this.$deepCopy(this.playerNeck))
    }
    var sd = localStorage.getItem('_sd')
    this.loadGame(sd)
    // 랜덤 던전 생성
    this.createdDungeons()
  },
  computed: {
    attribute() { return this.$store.state.playerAttribute.attribute },
    healthRecoverySpeed() { return this.$store.state.playerAttribute.healthRecoverySpeed },
    userGold() { return this.$store.state.playerAttribute.GOLD },
    playerWeapon() { return this.$store.state.playerAttribute.weapon },
    playerArmor() { return this.$store.state.playerAttribute.armor },
    playerRing() { return this.$store.state.playerAttribute.ring },
    playerNeck() { return this.$store.state.playerAttribute.neck },
    endlessLv() { return this.$store.state.playerAttribute.endlessLv },
    playerLv() { return this.$store.state.playerAttribute.lv },
    operatorSchemaIsMobile() { return this.$store.state.operatorSchemaIsMobile }
  },
  watch: {
    sysInfo() {
      var element = document.getElementById('sysInfo')
      // 렌더링 완료 후 목록의 맨 아래로 스크롤
      this.$nextTick(() => {
        element.scrollTop = element.scrollHeight + 20
      })
    },
    upEChallenge() {
      this.reEChallenge = !this.upEChallenge
    },
    reEChallenge() {
      this.upEChallenge = !this.reEChallenge
    },
    GMEquipLv() {
      this.GMEquipLv = this.GMEquipLv > 210 ? 210 : this.GMEquipLv
      this.GMEquipLv = this.GMEquipLv < 1 ? 1 : this.GMEquipLv
    },
    GMEquipQu() {
      this.GMEquipQu = this.GMEquipQu > 4 ? 4 : this.GMEquipQu
      this.GMEquipQu = this.GMEquipQu < 0 ? 0 : this.GMEquipQu
    }
  },
  methods: {
    /**
     * 캐릭터 이름 확인 및 모달 표시
     */
    checkCharacterName() {
      const savedName = localStorage.getItem('characterName')
      if (!savedName) {
        // 캐릭터 이름이 없으면 모달 표시
        this.showCharacterNameModal = true
      } else {
        // 캐릭터 이름이 있으면 store에 저장
        this.$store.commit('set_player_nickname', savedName)
      }
    },
    /**
     * 캐릭터 이름 확정 콜백
     */
    onCharacterNameConfirm(name) {
      this.showCharacterNameModal = false
      console.log('캐릭터 이름 설정됨:', name)
      // 환영 메시지 추가
      this.$store.commit('set_sys_info', {
        type: 'success',
        msg: `${name}님 환영합니다! 모험을 시작하세요.`
      })
    },
    /**
     * 기록 갱신 시 백엔드에 자동 제출
     */
    submitRecordIfUpdated() {
      const currentRecord = this.$store.state.currentRecord
      const playerState = this.$store.state.playerAttribute

      // 최고 층수 계산 (endless level이 높으면 그것을 사용)
      const bestFloor = Math.max(
        this.dungeonsArr.length > 0 ? this.playerLv : 0,
        playerState.endlessLv || 0
      )

      // 최고 강화 수치 계산 (모든 장비의 강화 수치 중 최대값)
      const maxEnhanceLevel = Math.max(
        playerState.weapon.enchantlvl || 0,
        playerState.armor.enchantlvl || 0,
        playerState.ring.enchantlvl || 0,
        playerState.neck.enchantlvl || 0
      )

      // 대표 장비 찾기 (강화가 가장 높은 장비)
      const equipments = [
        { ...playerState.weapon, type: 'weapon' },
        { ...playerState.armor, type: 'armor' },
        { ...playerState.ring, type: 'ring' },
        { ...playerState.neck, type: 'neck' }
      ]
      const bestEquip = equipments.reduce((best, curr) => {
        return (curr.enchantlvl || 0) > (best.enchantlvl || 0) ? curr : best
      }, equipments[0])

      // 대표 장비 정보 추출
      const bestItemName = (bestEquip.type && bestEquip.type.name) || ''
      const bestItemTier = (bestEquip.quality && bestEquip.quality.name) || '일반'
      const bestItemPower = bestEquip.enchantlvl || 0

      // 닉네임 설정 (처음엔 기본값, 나중에 수동 입력 가능)
      const nickname = currentRecord.nickname || `플레이어_${Math.random().toString(36).substr(2, 9)}`

      // 기록이 갱신되었는지 확인
      const recordUpdated =
        bestFloor > currentRecord.bestFloor ||
        (bestFloor === currentRecord.bestFloor && maxEnhanceLevel > currentRecord.maxEnhanceLevel)

      if (recordUpdated) {
        // 기록 업데이트
        this.$store.commit('update_current_record', {
          nickname,
          bestFloor,
          maxEnhanceLevel,
          bestItemName,
          bestItemTier,
          bestItemPower
        })

        // 백엔드에 제출
        submitScore({
          nickname,
          bestFloor,
          maxEnhanceLevel,
          bestItemName,
          bestItemTier,
          bestItemPower
        })
      }
    },

    navToGithub() {
      window.open('https://github.com/Couy69/vue-idle-game', '_blank');
    },
    /**
     * 던전 새로고침
     * @param constraint 강제 새로고침 여부
     */
    createdDungeons(constraint) {
      if (!constraint) {
        if (this.dungeonsTime) {
          this.$store.commit("set_sys_info", {
            msg: `
                    방금 새로고침했습니다. ${this.dungeonsTimeO}초 후 다시 새로고침 가능합니다.
                  `,
            type: 'wrning'
          });
          return
        }
        this.dungeonsTime = setInterval(() => {
          this.dungeonsTimeO--
          if (this.dungeonsTimeO <= 0) {
            clearInterval(this.dungeonsTime)
            this.dungeonsTime = ''
            this.dungeonsTimeO = 30
          }
        }, 1000)
      }

      this.dungeonsArr = []
      let Co = [0.85, 0.1, 0.05]
      for (let i = this.playerLv - 1; i > this.playerLv - 5; i--) {
        if (i < 1) {
          break
        }
        let difficulty = 1, r = Math.random()
        // 일반 던전 생성 시 일정 확률로 고난도 던전 등장
        if (r <= Co[0]) {
          difficulty = 1
        } else if (r < Co[1] + Co[0] && r >= Co[0]) {
          difficulty = 2
        } else {
          difficulty = 3
        }
        if (i > 100) {
          var lv = Math.floor(this.playerLv * (100 - (this.playerLv - i)) / 100)
        } else {
          var lv = i
        }
        this.dungeonsArr.push(handle.createRandomDungeons(lv, 1))
        if (difficulty != 1) {
          this.dungeonsArr.push(handle.createRandomDungeons(i, difficulty))
        }
      }
      for (let i = this.playerLv; i < this.playerLv + 6; i++) {
        let difficulty = 1, r = Math.random()
        // 일반 던전 생성 시 일정 확률로 고난도 던전 등장
        if (r <= Co[0]) {
          difficulty = 1
        } else if (r < Co[1] + Co[0] && r >= Co[0]) {
          difficulty = 2
        } else {
          difficulty = 3
        }
        if (i > 100) {
          var lv = Math.floor(this.playerLv * (100 + (i - this.playerLv)) / 100)
        } else {
          var lv = i
        }
        this.dungeonsArr.push(handle.createRandomDungeons(lv, 1))
        if (difficulty != 1) {
          this.dungeonsArr.push(handle.createRandomDungeons(lv, difficulty))
        }
      }
    },
    copySavaData() {
      var imSavadataTextArea = document.getElementById("imSavedata");
      imSavadataTextArea.select(); // 텍스트 선택
      document.execCommand("copy"); // 복사 명령 실행
      this.$store.commit("set_sys_info", {
        msg: `
                세이브가 복사되었습니다. 메모장에 저장하세요
              `,
        type: 'win'
      });
      this.closePanel()
    },
    pasteSaveData() {

    },
    exportSavedata() {
      let backpackPanel = this.findComponentDownward(
        this,
        "backpackPanel",
      );
      this.exportSaveDataPanelOpened = true
      var data = {
        playerEquipment: {
          playerWeapon: this.$store.state.playerAttribute.weapon,
          playerArmor: this.$store.state.playerAttribute.armor,
          playerRing: this.$store.state.playerAttribute.ring,
          playerNeck: this.$store.state.playerAttribute.neck,
        },
        lv: this.$store.state.playerAttribute.lv,
        backpackEquipment: backpackPanel.grid,
        gold: this.$store.state.playerAttribute.GOLD,
        endlessLv: this.$store.state.playerAttribute.endlessLv,
        rA: this.$store.state.reincarnationAttribute,
        r: {
          count: this.$store.state.reincarnation.count,
          point: this.$store.state.reincarnation.point,
        }
      }
      this.saveDateString = Base64.encode(Base64.encode(JSON.stringify(data)))
    },
    importSaveData() {
      if (!this.saveDateString) {
        this.$store.commit("set_sys_info", {
          msg: `
                먼저 세이브 데이터를 입력하세요!
              `,
          type: 'warning'
        });
      }
      this.loadGame(this.saveDateString)
      this.closePanel()
    },
    windowVisibilitychange() {
      if (!this.inDungeons) {
        if (!this.autoHealthRecovery) {
          this.autoHealthRecovery = setInterval(() => {
            this.$store.commit('set_player_curhp', this.healthRecoverySpeed * (this.attribute.MAXHP.value / 50))
          }, 1000)
        }
        return
      }
      if (document.hidden) {
        clearInterval(this.autoHealthRecovery)
        this.autoHealthRecovery = ''
      } else {
        this.autoHealthRecovery = setInterval(() => {
          this.$store.commit('set_player_curhp', this.healthRecoverySpeed * (this.attribute.MAXHP.value / 50))
        }, 1000)
      }
    },
    async saveGame(needInfo) {
      var data = {}
      var backpackPanel = this.findComponentDownward(
        this,
        "backpackPanel",
      );
      data = {
        playerEquipment: {
          playerWeapon: this.$store.state.playerAttribute.weapon,
          playerArmor: this.$store.state.playerAttribute.armor,
          playerRing: this.$store.state.playerAttribute.ring,
          playerNeck: this.$store.state.playerAttribute.neck,
        },
        backpackEquipment: backpackPanel.grid,
        lv: this.$store.state.playerAttribute.lv,
        gold: this.$store.state.playerAttribute.GOLD,
        endlessLv: this.$store.state.playerAttribute.endlessLv,
        rA: this.$store.state.reincarnationAttribute,
        r: {
          count: this.$store.state.reincarnation.count,
          point: this.$store.state.reincarnation.point,
        }
      }
      var saveData = Base64.encode(Base64.encode(JSON.stringify(data)))
      localStorage.setItem('_sd', saveData)

      needInfo && this.$store.commit("set_sys_info", {
        msg: `
              게임 진행 상황이 저장되었습니다.
            `,
        type: 'win'
      });
    },
    loadGame(sd) {
      try {
        if (sd) {
          // 저장 데이터 호환 처리
          var saveDataStr = Base64.decode(Base64.decode(sd))
          saveDataStr = saveDataStr.replace(/playerAcc/gi, 'playerRing')
          saveDataStr = saveDataStr.replace(/acc/gi, "ring")
          this.saveData = JSON.parse(saveDataStr)
          if (!this.saveData.r) {
            this.saveData.r = {
              count: 0,
              point: 0,
            }
          }
          if (!this.saveData.ra) {
            this.saveData.ra = {
              'HP': 0,
              'ATK': 0,
              'CRIT': 0,
              'CRITDMG': 0,
              'DEF': 0,
              'BLOC': 0,
              'MOVESPEED': 0,
              'BATTLESPEED': 0,
            }
          }
          this.saveData.lv = this.saveData.lv ? this.saveData.lv : 1
          var backpackPanel = this.findComponentDownward(
            this,
            "backpackPanel",
          );
          if (JSON.stringify(this.saveData) != '{}') {
            backpackPanel.grid = this.saveData.backpackEquipment
          }
          if (!this.saveData.playerEquipment.playerNeck) {
            this.saveData.playerEquipment.playerNeck = {
              "lv": 1,
              itemType: 'neck',
              "quality": {
                name: '낡은',
                qualityCoefficient: 0.7,
                probability: '0.25',
                color: '#a1a1a1',
                extraEntryNum: 1,
              },
              "type": {
                "name": "초보자의 목걸이",
                "des": "초보자가 착용하는 일반 목걸이",
                "iconSrc": "./icons/Ac_3.png",
                "entry": [{
                  "valCoefficient": 0.9,
                  "value": 20,
                  "showVal": "+20",
                  "type": "HP",
                  "name": "생명력"
                }]
              },
              "extraEntry": [{
                "type": "CRIT",
                "value": 10,
                "showVal": "+10%",
                "name": "치명타율"
              }]
            }
          }
          this.$store.commit('set_player_ring', this.$deepCopy(this.saveData.playerEquipment.playerRing))
          this.$store.commit('set_player_weapon', this.$deepCopy(this.saveData.playerEquipment.playerWeapon))
          this.$store.commit('set_player_armor', this.$deepCopy(this.saveData.playerEquipment.playerArmor))
          this.$store.commit('set_player_neck', this.$deepCopy(this.saveData.playerEquipment.playerNeck))
          if (this.saveData.rA) {
            this.saveData.rA && this.$store.commit('set_player_rein_attribute', this.$deepCopy(this.saveData.rA))
          }
          if (this.saveData.r) {
            this.saveData.r && this.$store.commit('set_player_rein', this.$deepCopy(this.saveData.r))
          }
          this.$store.commit('reset_player_gold', parseInt(this.saveData.gold) || 0)
          this.$store.commit('set_endless_lv', parseInt(this.saveData.endlessLv) || 0)
          this.$store.commit('set_player_lv', parseInt(this.saveData.lv) || 0)
        }
        else {
          this.$store.commit('set_player_ring', this.$deepCopy(this.playerRing))
          this.$store.commit('set_player_weapon', this.$deepCopy(this.playerWeapon))
          this.$store.commit('set_player_armor', this.$deepCopy(this.playerArmor))
          this.$store.commit('set_player_neck', this.$deepCopy(this.playerNeck))
        }

        this.$store.commit("set_sys_info", {
          msg: `
                세이브 로드 성공
              `,
          type: 'win'
        });
      } catch (error) {
        console.log(error)
        this.$store.commit("set_sys_info", {
          msg: `
              세이브가 손상되었습니다!
            `,
          type: 'warning'
        });
      }
    },
    clearSysInfo() {
      this.$store.commit('clear_sys_info')
    },
    createGMEquip() {
      this.$store.commit("set_player_gold", parseInt(this.GMGold));
      var b = this.findComponentDownward(this, "weaponPanel");
      var item = b.createNewItem(this.GMEquipQu, this.GMEquipLv);
      item = JSON.parse(item);
      this.$store.commit('set_player_lv', this.GMPlayerLv)
      var backpackPanel = this.findComponentDownward(
        this,
        "backpackPanel",
      );
      for (let i = 0; i < backpackPanel.grid.length; i++) {
        if (JSON.stringify(backpackPanel.grid[i]).length < 3) {
          this.$set(backpackPanel.grid, i, item);
          break;
        }
      }
      var b = this.findComponentDownward(this, "armorPanel");
      var item = b.createNewItem(this.GMEquipQu, this.GMEquipLv);
      item = JSON.parse(item);
      var backpackPanel = this.findComponentDownward(
        this,
        "backpackPanel",
      );
      for (let i = 0; i < backpackPanel.grid.length; i++) {
        if (JSON.stringify(backpackPanel.grid[i]).length < 3) {
          this.$set(backpackPanel.grid, i, item);
          break;
        }
      }
      var b = this.findComponentDownward(this, "ringPanel");
      var item = b.createNewItem(this.GMEquipQu, this.GMEquipLv);
      item = JSON.parse(item);
      var backpackPanel = this.findComponentDownward(
        this,
        "backpackPanel",
      );
      for (let i = 0; i < backpackPanel.grid.length; i++) {
        if (JSON.stringify(backpackPanel.grid[i]).length < 3) {
          this.$set(backpackPanel.grid, i, item);
          break;
        }
      }

      var b = this.findComponentDownward(this, "neckPanel");
      var item = b.createNewItem(this.GMEquipQu, this.GMEquipLv);
      item = JSON.parse(item);
      var backpackPanel = this.findComponentDownward(
        this,
        "backpackPanel",
      );
      for (let i = 0; i < backpackPanel.grid.length; i++) {
        if (JSON.stringify(backpackPanel.grid[i]).length < 3) {
          this.$set(backpackPanel.grid, i, item);
          break;
        }
      }
      this.backpackPanelOpened = true
      this.GMOpened = false
    },
    showDungeonsInfo(k) {
      // var b = this.findComponentDownward(this, 'dungeons')
      this.dungeons = this.dungeonsArr[k]
      if (this.dungeons.difficulty != 1) {
        this.reChallenge = false
      }
    },
    showEndlessDungeonsInfo() {
      this.reChallenge = false
      this.dungeons = handle.createRandomDungeons(this.$store.state.playerAttribute.endlessLv * 5, 3)
      this.dungeons.lv = this.$store.state.playerAttribute.endlessLv
      this.dungeons.type = 'endless'
    },
    closeDungeonsInfo() {
      this.dungeons = ''
    },
    eventBegin() {
      var b = this.findComponentDownward(this, 'dungeons')
      b.dungeons = this.dungeons
      b.evenHandle()
      // this.dungeons = ''
      this.inDungeons = true
    },
    eventEnd() {
      this.inDungeons = false;
      this.dungeons = ''

      var b = this.findComponentDownward(this, 'dungeons')
      b.forcedToStopEvent()

      this.$store.commit("set_sys_info", {
        msg: `
              도전을 수동으로 중단했습니다
            `,
        type: 'warning'
      });
      setTimeout(() => {

      })
    },
    resetEndlessLv() {
      this.$message({
        message: '무한 레벨이 초기화됩니다. 진행하시겠습니까?',
        title: '알림',
        confirmBtnText: '초기화',
        onClose: () => {
          this.$store.commit("set_endless_lv", 1);
          this.closeDungeonsInfo()
          this.$store.commit("set_sys_info", {
            msg: `
              무한 도전 층수가 1층으로 초기화되었습니다.
            `,
            type: 'win'
          });
        }
      })
    },
    openMenuPanel(type) {
      this.backpackPanelOpened = this.shopPanelOpened = this.leaderboardPanelOpened = false
      switch (type) {
        case 'backpack':
          this.backpackPanelOpened = !this.backpackPanelOpened
          break;
        case 'shop':
          this.shopPanelOpened = !this.shopPanelOpened
          break;
        case 'rein':
          this.reinPanelOpened = !this.reinPanelOpened
          break;
        case 'leaderboard':
          this.leaderboardPanelOpened = !this.leaderboardPanelOpened
          break;
        default:
          break;
      }

    },
    closePanel() {
      this.backpackPanelOpened = this.shopPanelOpened = this.leaderboardPanelOpened = this.importSaveDataPanelOpened = this.exportSaveDataPanelOpened = this.strengthenEquipmentPanelOpened = this.reinPanelOpened = false
      this.GMOpened = false
      this.saveDateString = ''

      let equimentPanel = this.findComponentDownward(
        this,
        "equimentPanel",
      );
      equimentPanel.stopAutoStreng()
    },
    initial() {
      let html = document.documentElement;
      let wW = html.clientHeight;
      let designSize = 1000; // 기준 높이
      if (!this.fullScreen) {
        wW = html.clientHeight;
      }
      let rem = (wW * 100) / designSize;
      document.documentElement.style.fontSize = rem + "px";

      if (document.documentElement.clientWidth < 768) {
        this.$store.commit('set_operator_schema', true)
      } else {
        this.$store.commit('set_operator_schema', false)
      }
    },
    contextmenu(e) {
      // 마우스 우클릭
    },
    showItemInfo(e, type, item, needComparison) {
      if (needComparison === false) {
        this.needComparison = false
      } else {
        this.needComparison = true
      }
      let x = e.pageX, y = e.pageY, maxH = window.innerHeight
      // 툴팁을 더 위로 올리기 위해 y 값에서 큰 값을 빼기
      if (y < window.innerHeight / 2) {
        this.itemDialogStyle = {
          display: 'flex',
          'top': Math.max(10, y - 200) + 'px',
          'left': x + 20 + 'px',
        }
      } else {
        this.itemDialogStyle = {
          display: 'flex',
          'bottom': Math.max(10, maxH - y + 250) + 'px',
          'left': x + 20 + 'px',
        }
      }
      switch (type) {
        case 'weapon':
          this.weapon = item
          this.weaponShow = true
          break;
        case 'armor':
          this.armor = item
          this.armorShow = true
          break;
        case 'ring':
          this.ring = item
          this.ringShow = true
          break;
        case 'neck':
          this.neck = item
          this.neckShow = true
          break;
        default:
          break;
      }
    },
    closeItemInfo() {
      this.needComparison = true;
      this.weaponShow = this.armorShow = this.ringShow = this.neckShow = false
    },
    setSysInfo() {
      this.$store.commit("set_sys_info", {
        msg: `
              던전 탐험 성공!
            `,
        type: 'win'
      });
    }
  }
};


</script>
<style lang="scss" scoped>
* {
  box-sizing: border-box;
  user-select: none;
}
a {
  cursor: pointer;
}
.main {
  background: #111;
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  color: #eee;
  height: 100%;
  .user-status {
    position: absolute;
    top: 0.1rem;
    left: 0.1rem;
    border: 2px solid #ccc;
    height: 4rem;
    width: 4rem;
    padding: 0.1rem;
    display: flex;
    flex-direction: column;
    .hp {
      cursor: pointer;
      height: 0.7rem;
      width: 100%;
      display: flex;
      border: 2px solid #ccc;
      align-items: center;
      padding-left: 0.2rem;
      margin-bottom: 0.1rem;
      img {
        width: 0.5rem;
        height: 0.5rem;
      }
      .value {
        font-size: 0.26rem;
        font-weight: bold;
        text-align: center;
        flex: 1;
      }
    }
    .lv {
      cursor: pointer;
      height: 0.7rem;
      width: 100%;
      display: flex;
      border: 2px solid #ccc;
      align-items: center;
      padding-left: 0.2rem;
      margin-bottom: 0.1rem;
      img {
        width: 0.5rem;
        height: 0.5rem;
      }
      .value {
        display: flex;
        justify-content: space-around;
        font-size: 0.26rem;
        font-weight: bold;
        text-align: center;
        flex: 1;
        align-items: center;
      }
    }
    .other {
      img {
        width: 0.35rem !important;
        height: 0.35rem !important;
      }
      display: flex;
      flex: 1;
      padding: 0.1rem;
      border: 2px solid #ccc;
      flex-wrap: wrap;
      & > div,
      .item {
        cursor: pointer;
        width: 33.3%;
        height: 50%;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding-top: 0.05rem;
        flex-direction: column;
        .value {
          margin-top: 0.06rem;
          font-size: 0.23rem;
          font-weight: normal;
          flex: 1;
          display: flex;
          align-items: center;
          flex-direction: column;
        }
      }
      .item {
        width: 100%;
      }
    }
  }
  .user-item {
    position: absolute;
    top: 0.1rem;
    left: 4.2rem;
    border: 2px solid #ccc;
    height: 4rem;
    width: 4rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-around;
    padding: 0.2rem 0;
    padding-top: 0.1rem;
    cursor: pointer;
    & > div {
      background: rgba(0, 0, 0, 0.7);
      width: calc(100% - 0.4rem);
      margin: 0 20rem;
    }
    .uii {
      display: flex;
      width: calc(100% - 0.4rem);
    }
    .gold {
      cursor: pointer;
      height: 0.7rem;
      margin: 0.1rem;
      margin-top: 0.08rem;
      width: calc(100%);
      display: flex;
      align-items: center;
      padding-left: 0.1rem;
      font-size: 0.22rem;
      span {
        font-size: 0.2rem;
        font-weight: bold;
        text-align: right;
        flex: 1;
        padding: 0.1rem 0.08rem;
        display: flex;
        align-items: flex-end;
        justify-content: flex-end;
      }
    }
    .title {
      display: flex;
      padding: 0.05rem;
      width: 100%;
      .icon {
        width: 0.56rem;
        height: 0.56rem;
        background-color: #000;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 0.04rem;
      }
      .name {
        font-size: 0.2rem;
        height: 0.46rem;
        margin-left: 0.2rem;
        line-height: 0.46rem;
      }
    }
  }
  .sys-info {
    position: absolute;
    border: 2px solid #ccc;
    height: calc(100% - 4.4rem);
    width: 8.1rem;
    bottom: 0.1rem;
    left: 0.1rem;

    transition: 0.2s;
    padding: 0.2rem;
    .clear {
      position: absolute;
      top: 0.2rem;
      right: 0.2rem;
      cursor: pointer;
      &:hover {
        text-decoration: underline;
      }
    }
    #sysInfo {
      overflow-y: auto;
      transition: 0.2s;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;
    }
    .info {
      margin: 0.03rem 0;
    }
    a {
      cursor: pointer;
      text-decoration: underline;
      margin-left: 0.05rem;
    }
    .warning > span {
      color: #f90202;
    }
    .battle > span {
      color: #de8618;
    }
    .win > span {
      color: #24c4de;
    }
    .trophy > span {
      color: #2fe20f;
    }
  }
  .map {
    position: absolute;
    right: 0.1rem;
    left: 8.3rem;
    top: 0.1rem;
    bottom: 0.1rem;
    border: 2px solid #ccc;
    background-image: url(../assets/img/map.jpg);
    background-repeat: no-repeat;
    background-size: 100% 100%;
    .plan {
      position: absolute;
      top: 0.1rem;
      width: calc(100% - 0.3rem);
      left: 0.15rem;
      height: 1rem;
      background: rgba(54, 121, 176, 0.68);
      text-align: center;
      font-size: 0.4rem;
      line-height: 1rem;
    }
    .eventEnd {
      position: absolute;
      top: 1.1rem;
      right: 0rem;
      height: 0.4rem;
      font-size: 0.16rem;
      line-height: initial;
    }
    .event-icon {
      position: absolute;
      cursor: pointer;
      width: 0.55rem;
      height: 0.75rem;
      border: 1px solid #111;
      background: rgba(0, 0, 0, 0.5);
      border-radius: 4px;
      box-shadow: 0 0 4px 4px rgba(100, 255, 36, 0.5);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      // transform: translate(-50%, -50%);
      // background-image: url(../assets/icons/icon_81.png);
      // background-repeat: no-repeat;
      // background-position: top center;
      // background-color: rgba(245, 54, 54, 0.7);
      // background-size: 30px 29px;
      .icon-image {
        width: 0.45rem;
        height: 0.45rem;
        border-radius: 50%;
        background-image: url(../assets/icons/menu/d1.png);
        background-color: rgba(100, 255, 36, 0.6);
        background-repeat: no-repeat;
        background-position: center center;
        background-size: 30px 29px;
      }
      span {
        // position: absolute;
        // top: 100%;
        // left: 50%;
        // transform: translateX(-50%);
        text-shadow: 1px 1px 3px rgb(0, 0, 0);
        white-space: nowrap;
        width: 100%;
        text-align: center;
        border-top: 1px solid rgba(100, 255, 36, 0.6);
        margin-top: 0.03rem;
        font-size: 0.14rem;
      }
    }
    .low-level {
      // background-image: url(../assets/icons/menu/d1.png);
      // background-color: rgba(100, 255, 36, 0.7);
    }
    .h-level {
      box-shadow: 0 0 4px 4px rgba(245, 241, 0, 0.5);
      .icon-image {
        background-image: url(../assets/icons/menu/d2.png);
        background-color: rgba(245, 241, 0, 0.6);
      }
      span {
        border-top: 1px solid rgba(245, 241, 0, 0.6);
      }
      // background-image: url(../assets/icons/menu/d2.png);
      // background-color: rgba(245, 241, 0, 0.7);
    }
    .boss {
      box-shadow: 0 0 4px 4px rgba(245, 54, 54, 0.5);
      .icon-image {
        background-image: url(../assets/icons/menu/d3.png);
        background-color: rgba(245, 54, 54, 0.6);
      }
      span {
        border-top: 1px solid rgba(245, 54, 54, 0.6);
      }
      // background-image: url(../assets/icons/menu/d3.png);
    }
    .endless {
      box-shadow: 0 0 4px 4px rgba(245, 69, 0, 0.5);
      .icon-image {
        background-image: url(../assets/icons/endless.png);
        background-color: rgba(245, 69, 0, 0.6);
      }
      span {
        border-top: 1px solid rgba(245, 69, 0, 0.6);
      }
    }
  }
}
.dialog {
  position: absolute;
  display: none;
  z-index: 9999;
  & > div {
    margin: 0.1rem;
  }
  display: flex;
  justify-content: space-between;
}
.weaponShow {
  top: 0.67rem;
  left: 7.98rem;
  display: flex;
}
.armorShow {
  top: 1.77rem;
  left: 7.98rem;
  display: flex;
}
.ringShow {
  top: 2.77rem;
  left: 7.98rem;
  display: flex;
}
.menu {
  position: absolute;
  bottom: 0.15rem;
  background: rgba($color: #000000, $alpha: 0.4);
  left: 8.33rem;
  padding: 0.1rem;
  border-top-right-radius: 0.1rem;
  display: flex;
  & > div {
    display: flex;
    align-items: center;
    flex-direction: column;
    cursor: pointer;
    margin: 0 0.2rem;
    justify-content: space-between;
    span {
      color: #fff;
      font-size: 0.3rem;
      line-height: 0.3rem;
      padding: 0.1rem 0;
      font-weight: bold;
      text-shadow: 1px 1px 3px rgb(0, 0, 0);
    }
  }
}
.dialog-backpackPanel {
  position: absolute;
  z-index: 9;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 2px solid #fff;
  border-radius: 6px;
  box-shadow: 0 0 5px 5px rgba(0, 0, 0, 0.7);
  background: rgba(0, 0, 0, 0.7);
  .title {
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    padding: 0.1rem;
    height: 0.6rem;
    border-bottom: 1px solid #ccc;
    .close {
      cursor: pointer;
      position: absolute;
      top: 0.13rem;
      right: 0.15rem;
      display: block;
      width: 0.3rem;
      height: 0.3rem;
      background-image: url(../assets/icons/close.png);
      background-size: cover;
    }
  }
  .body {
    padding: 0.1rem;
    display: flex;
    flex-direction: column;
    .prompt-message {
      font-size: 0.12rem;
      margin: 0.04rem 0;
    }
  }
  .savedata-textarea {
    width: 300px;
    height: 180px;
    user-select: text;
    padding: 2px;
    background: rgba($color: #ffffff, $alpha: 0.8);
  }
  .footer {
    border-top: 1px solid #ccc;
    padding: 0.06rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
.item-close {
  display: none;
  position: absolute;
  top: -0.52rem;
  right: 50%;
  transform: translateX(68%);
  background: #000;
  padding: 0.04rem 0.1rem;
  border-radius: 0.06rem;
  border: 1px solid #fff;
}
.close {
  cursor: pointer;
  display: block;
  width: 0.25rem;
  height: 0.25rem;
  background-image: url(../assets/icons/close.png);
  background-size: cover;
}
.gm-panel {
  width: 5rem;
  height: 3rem;
  .content {
    input {
      padding: 0.05rem 0.1rem;
      width: 1.4rem;
    }
    flex-direction: column;
    display: flex;
    justify-content: center;
    padding: 0.1rem;
    align-items: center;
    justify-content: center;
  }
}
.dungeons-Info {
  z-index: 2;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 3.5rem;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 4px;
  border: 2px solid #ccc;
  height: 3.5rem;
  padding: 0.1rem;
  .info {
    padding: 0.1rem 0.2rem;
    font-size: 0.12rem;
    color: #999;
  }
  .dungeons-close {
    cursor: pointer;
    position: absolute;
    top: 0.1rem;
    right: 0.1rem;
    display: block;
    width: 0.23rem;
    height: 0.23rem;
    background-image: url(../assets/icons/close.png);
    background-size: cover;
  }
  .dungeons-re {
    cursor: pointer;
    position: absolute;
    top: 0.1rem;
    right: 0.5rem;
    display: block;
    width: 0.23rem;
    height: 0.23rem;
    background-image: url(../assets/icons/re.png);
    background-size: cover;
  }
  .dungeons-title {
    margin-top: 0.1rem;
    font-size: 0.22rem;
    margin-bottom: 0.2rem;
  }
  .handle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    white-space: nowrap;
    font-size: 0.14rem;
    margin-top: 0.1rem;
    & > div {
      display: flex;
      align-items: center;
    }
    p {
      display: flex;
      align-items: center;
    }
    input {
      width: 0.2rem;
      height: 0.2rem;
      min-height: 15px;
      min-width: 15px;
      margin-right: 0.05rem;
    }
  }
  .handle-column {
    display: flex;
    flex-direction: column;
    p {
      display: flex;
      align-items: center;
    }
  }
  .jjj {
    font-size: 0.16rem;
    width: 100%;
    justify-content: space-between;
    display: flex;
    padding: 0.15rem 0.25rem;
    align-items: center;
    .dungeons-dps {
      color: #f90202;
      text-shadow: 0px 0px 2px rgba(245, 54, 54, 0.7);
    }
    .dungeons-difficulty {
      text-align: right;
    }
  }
  .desc {
    width: 100%;
    height: 1.5rem;
    font-size: 0.14rem;
    border-top: 1px solid #ccc;
    padding: 0.1rem;
    color: #999;
  }
  .dungeons-btn {
    margin: 0.2rem 0.3rem;
    padding: 0.1rem 0.3rem;
    cursor: pointer;
    color: #fff;
    background: #000;
    border: 1px solid #fff;
    white-space: nowrap;
  }
}

// 모바일 세로 화면 최적화 (768px 이하)
@media (max-width: 768px) {
  .main {
    display: block !important;
    overflow-y: auto;
    overflow-x: hidden;

    // 상단 영역: 스탯/캐릭터 정보 (왼쪽) + 장비 정보 (오른쪽)
    .user-status {
      position: relative !important;
      top: 0 !important;
      left: 0 !important;
      width: calc(50% - 0.15rem) !important;
      height: auto !important;
      margin: 0.1rem !important;
      margin-right: 0.05rem !important;
      display: block !important;
      float: left !important;
      box-sizing: border-box;

      & > div {
        width: 100%;
        margin-bottom: 0.05rem;
      }

      .other {
        padding: 0.1rem;

        & > div, .item {
          width: 33.33%;
          height: auto;
          padding: 0.05rem;
        }
      }
    }

    .user-item {
      position: relative !important;
      top: 0 !important;
      left: 0 !important;
      width: calc(50% - 0.15rem) !important;
      height: auto !important;
      margin: 0.1rem !important;
      margin-left: 0.05rem !important;
      display: block !important;
      float: left !important;
      padding: 0.1rem !important;
      box-sizing: border-box;

      & > div:not(.uii) {
        width: 100%;
        margin: 0.05rem 0;
      }

      .uii {
        width: 100% !important;
        flex-direction: row !important;
        display: flex !important;
        margin: 0 !important;
        padding: 0.08rem !important;
        background: rgba(0, 0, 0, 0.7) !important;
        justify-content: space-between !important;
        gap: 0.1rem !important;

        & > div {
          flex: 1 !important;
          margin: 0 !important;
        }

        .gold {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          padding: 0.05rem 0.08rem !important;
          font-size: 0.14rem !important;
          height: auto !important;
          min-height: 0.4rem !important;
          width: auto !important;
          margin: 0 !important;
          background: transparent !important;

          span {
            font-size: 0.14rem !important;
            font-weight: bold !important;
            margin-left: 0.05rem !important;
            text-align: right !important;
            padding-right: 0 !important;
          }
        }
      }
    }

    // 중간 영역: 지도 중앙 배치 + 오른쪽 세로 버튼 메뉴
    .map {
      position: relative;
      left: 0;
      right: 0;
      top: 0;
      bottom: auto;
      width: calc(100% - 0.75rem);
      height: 5.5rem;
      margin: 0.1rem auto;
      margin-right: 0.75rem;
      display: block;
      clear: both;
    }

    .menu {
      position: fixed;
      right: 0.05rem;
      top: 30%;
      transform: translateY(-20%);
      left: auto;
      bottom: auto;
      flex-direction: column;
      padding: 0.08rem 0.04rem;
      background: rgba(0, 0, 0, 0.85);
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 0.12rem 0 0 0.12rem;
      z-index: 100;
      max-height: 70vh;
      overflow-y: auto;
      overflow-x: hidden;
      box-shadow: -2px 0 8px rgba(0, 0, 0, 0.5);

      & > div {
        margin: 0.08rem 0;

        .Backpack {
          width: 0.55rem;
          height: 0.55rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 0.08rem;
          transition: all 0.2s;

          &:active {
            background: rgba(255, 255, 255, 0.2);
            transform: scale(0.95);
          }

          img {
            max-width: 0.42rem;
            max-height: 0.42rem;
          }
        }
      }
    }

    // 하단 영역: 텍스트 출력 패널
    .sys-info {
      position: relative !important;
      left: 0 !important;
      bottom: auto !important;
      width: calc(100% - 0.2rem) !important;
      height: 3rem !important;
      min-height: 2rem;
      margin: 0.1rem !important;
      margin-top: 0 !important;
      clear: both;

      #sysInfo {
        font-size: 0.12rem;
      }

      .clear {
        font-size: 0.12rem;
        padding: 0.05rem;
      }
    }

    // 다이얼로그 위치 조정
    .dialog {
      max-width: 90vw;
      flex-wrap: wrap;

      & > div {
        margin: 0.05rem;
      }
    }

    .dialog-backpackPanel {
      width: 90vw;
      max-width: 90vw;
      max-height: 80vh;
      overflow-y: auto;
    }

    .item-close {
      display: block;
    }

    // 던전 정보 패널 크기 조정
    .dungeons-Info {
      width: 90vw;
      max-width: 90vw;
      height: auto;
      max-height: 80vh;
      overflow-y: auto;
    }
  }
}

// 초소형 모바일 (480px 이하)
@media (max-width: 480px) {
  .main {
    .user-status {
      .other {
        & > div, .item {
          width: 25%;

          img {
            width: 0.25rem !important;
            height: 0.25rem !important;
          }

          .value {
            font-size: 0.16rem !important;
          }
        }
      }
    }

    .map {
      height: 4rem;
      width: calc(100% - 0.6rem);
      margin-right: 0.6rem;
    }

    .menu {
      & > div {
        .Backpack {
          width: 0.4rem;
          height: 0.4rem;

          img {
            max-width: 0.32rem;
            max-height: 0.32rem;
          }
        }
      }
    }

    .sys-info {
      height: 2.5rem;

      #sysInfo {
        font-size: 0.11rem;
      }
    }
  }
}
</style>
