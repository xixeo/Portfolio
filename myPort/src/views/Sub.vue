<template>
  <!-- chip area -->
  <v-row no-gutters align-content="start" justify="center" class="subPage pa-5">
    <v-col cols="12" class="pb-5">
      <v-chip closable>
        <svg-icon name="circle" />
        <span class="chipText"> 템플릿 </span>
      </v-chip>
      <v-chip closable>
        <svg-icon name="circle" />
        <span class="chipText"> 템플릿1 </span>
      </v-chip>
      <v-chip color="primary" class="text-primary" closable>
        <svg-icon name="circle" />
        <span class="chipText"> 템플릿 </span>
      </v-chip>
    </v-col>

    <!-- Tab area -->
    <v-col cols="12">
      <v-card elevation="0">
        <v-tabs v-model="tab" color="primarySub" align-tabs="start">
          <v-tab class="px-10" value="menu-1">MENU1</v-tab>
          <v-tab class="px-10" value="menu-2">MENU2</v-tab>
        </v-tabs>

        <!-- Tab menu-1 -->
        <v-window v-model="tab">
          <v-window-item value="menu-1">
            <v-row no-gutters="">
              <!-- 템플릿 조회조건 -->
              <i-card
                title="제목"
                subTitle="부제목"
                caption="부가설명"
                tooltip="툴팁"
                :btnList="btnList">
                <v-card class="bg-base">
                  <v-row no-gutters>
                    <i-input width="25%" title="text Field" />
                    <i-select width="25%" title="Select Box" />
                    <i-date-picker title="Date Picker" width="25%" />
                    <v-col class="d-flex align-center">
                      <span class="componentTitle">Popup</span>
                      <v-btn elevation="0" color="primary" @click="popup = true"> 팝업 </v-btn>
                    </v-col>
                  </v-row>
                  <v-row no-gutters class="pT-10">
                    <i-input width="25%" title="text" />
                    <i-select width="25%" title="Select" />
                    <i-date-picker title="Date Picker" width="25%" />
                    <v-col cols="auto" class="d-flex align-center">
                      <v-radio-group inline v-model="radio" class="d-flex align-center">
                        <span class="componentTitle">Radio</span>
                        <v-radio color="primary" label="1" :value="true" class="mr-5"></v-radio>
                        <v-radio color="primary" label="2" :value="false"> </v-radio>
                      </v-radio-group>
                    </v-col>
                  </v-row>
                </v-card>
              </i-card>

              <!-- 마스터 그리드 -->
              <i-card gridTitle="그리드 제목" :btnList="btnListGrid">
                <i-register-grid></i-register-grid>
              </i-card>

              <!-- 서브 그리드 -->
              <i-card gridTitle="그리드 제목">
                <i-compound-grid></i-compound-grid>
              </i-card>
            </v-row>
          </v-window-item>

          <!-- Tab menu-2 -->
          <v-window-item value="menu-2">
            <v-row no-gutters="">
              <!-- 공사책임자정보 -->
              <i-card title="공사책임자정보">
                <v-card class="bg-base">
                  <v-row no-gutters>
                    <i-input width="25%" title="성명" />
                    <i-input width="25%" title="휴대폰" />
                    <v-sheet width="295" class="bg-base inputCaption"
                      >*공사책임자정보는 우측 공사출입인원 목록의<br />
                      하단 출입인원지정버튼에서 선택하시면 자동 세팅 됩니다.</v-sheet
                    >
                    <i-input width="25%" title="현장전화" />
                  </v-row>
                </v-card>
              </i-card>

              <!-- 출입신청 작성자정보 (수정사항 발생 시 연락 가능한 정보) -->
              <i-card title="출입신청 작성자정보 (수정사항 발생 시 연락 가능한 정보)">
                <v-card class="bg-base">
                  <v-row no-gutters>
                    <i-input width="25%" title="작성자 성명" required />
                    <i-input width="25%" title="연락처" required />
                  </v-row>
                </v-card>
              </i-card>

              <!-- 공사정보 -->
              <i-card title="공사정보">
                <v-card class="bg-base">
                  <v-row no-gutters>
                    <i-input width="25%" title="공사장소" icon="search" required />
                    <i-input width="25%" class="pl-1" />
                    <i-select width="70%" title="호선/공사" />
                  </v-row>
                  <v-row no-gutters class="pT-10">
                    <i-textarea width="400" title="공사내용" required row="4" />
                    <i-textarea width="400" title="유해화학물질" title2="(MSDS)" row="4" />
                  </v-row>
                  <v-row no-gutters class="pT-10">
                    <i-textarea width="400" title="유해위험" title2="요인" row="4" />
                    <i-textarea width="400" title="유해화학물질" title2="사용량" row="4" />
                  </v-row>
                  <v-row no-gutters class="pT-10 d-flex align-start">
                    <i-input width="50%" title="출입용도" required />
                    <v-col cols="auto" width="50%">
                      <v-radio-group inline v-model="radio" class="d-flex align-center">
                        <span class="componentTitle">위험작업여부</span>
                        <v-radio color="primary" label="대상" :value="true" class="mr-5"></v-radio>
                        <v-radio color="primary" label="비대상" :value="false" class="mr-5">
                        </v-radio>
                        <v-btn variant="outlined" color="btnContnet">위험 작업분류 보기</v-btn>
                      </v-radio-group>
                      <span class="inputCaption"
                        >*위험작업 허가대상 임에도 불구하고 허가서 미 작성 및 미 승인 작업 발견 시
                        즉시 퇴출</span
                      >
                    </v-col>
                  </v-row>
                </v-card>
              </i-card>
            </v-row>
          </v-window-item>
        </v-window>
      </v-card>
    </v-col>
  </v-row>

  <!-- popup -->
  <i-popup @close="popup = false" :dialog="popup" width="600px">
    <template #title>부서저장</template>
    <template #default>
      <v-row no-gutters>
        <v-col cols="12" class="mT-10">
          <i-input width="100%" title="Text" titleWidth="85px" />
        </v-col>
        <v-col cols="12" class="mT-10">
          <i-input width="100%" title="Disable" titleWidth="85px" disable />
        </v-col>
        <v-col cols="12" class="mT-10">
          <i-select
            width="100%"
            title="Select"
            titleWidth="85px"
            :items="popupPeriodItem"
            v-model="data" />
        </v-col>
        <v-col cols="12" class="mT-10 d-flex align-start">
          <i-textarea width="100%" titleWidth="85px" title="공사내용" row="10" />
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="2"></v-col>
        <v-btn block height="45px" variant="flat" class="mr-3" color="btnCancel"> 취소 </v-btn>
        <v-btn block height="45px" variant="flat" class="mr-3" color="btnTertiary"> 저장 </v-btn>
      </v-row>
    </template>
  </i-popup>
</template>
<script setup>
import { ref } from 'vue'

// v-tab
const tab = ref('menu-1')

//radio
const radio = ref(true)

// popup
const popup = ref(false)

// btnList
const btnList = ref([
  { id: 'create', text: '추가', type: 'light', divide: false },
  { id: 'save', text: '저장', type: 'light', divide: false },
  { id: 'apply', text: '적용', type: 'dark', divide: true },
  { id: 'search', text: '검색', type: 'dark', divide: false },
  { id: 'print', text: '출력', type: 'v', divide: false }
])

const btnListGrid = ref([
  { id: 'create', text: '추가', type: 'light', divide: false },
  { id: 'save', text: '저장', type: 'light', divide: false },
  { id: 'apply', text: '적용', type: 'dark', divide: false }
])
</script>

<style lang="scss" scoped></style>
