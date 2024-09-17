<template>
      <i-popup @close="emitClose" :dialog="props.dialog" width="1300px">
        <template #title>
            <span class="mainPopupTitle">팝업</span>
        </template>
        <template #default>
        <v-row no-gutters class="pt-5">
            <v-col cols="2" class="contentTitle">팝업</v-col>
           
        </v-row>
        </template>
      </i-popup>
</template>

<script setup>
const props=defineProps({
    dialog:{Type:Boolean,default:false}
})
const emit=defineEmits([
    'close'
])
const emitClose=()=>{
    emit('close')
}

</script>

<style scoped>
.mainPopupTitle{
    font-size:30px;
    font-weight: 600;
}
.contentTitle{
    background-color: #f4f5f9;
    height:80px;
    display: flex;
    padding-left: 24px !important;
    align-items: center;
    margin-bottom:10px;
    border: solid 1px #f4f5f9;
    letter-spacing: -1px;
    font-size: 16px;
    font-weight: 300;
}

</style>