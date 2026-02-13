<template>
    <div class="business-tab">
        <div class="business-shop">
            <h3>{{ $t('business.buy_business') }}</h3>
            <div v-for="biz in businessDB" :key="biz.id" class="shop-card">
                <div class="card-header">
                    <span class="card-title">{{ $t(biz.name) }}</span>
                    <span class="card-cost">{{ biz.cost }}{{ biz.currency === 'dollars' ? '$' : '₽' }}</span>
                </div>
                <div class="card-desc">{{ $t(biz.desc) }}</div>
                <div class="card-details">
                    <span>{{ $t('business.income') }}: {{ biz.income }}₽/{{ $t('business.day') }}</span>
                    <span>{{ $t('business.risk') }}: {{ biz.risk }}</span>
                </div>
                <div class="card-actions">
                    <button @click="buyBusiness(biz.id)">{{ $t('business.buy_button') }}</button>
                </div>
            </div>
        </div>
        <div class="business-owned">
            <h3>{{ $t('business.your_assets') }}</h3>
            <div v-if="!businessStore.hasBusinesses">
                <p>{{ $t('business.no_business') }}</p>
            </div>
            <div v-else>
                <div v-for="b in businessStore.businesses" :key="b.id" class="owned-card">
                    <span class="card-title">{{ $t(getBusinessData(b.type).name) }}</span>
                    <span class="owned-income">+{{ getBusinessData(b.type).income }}₽</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useBusinessStore } from '@/stores/business';
import { BUSINESS_DB } from '@/data/business';
import { useGameStore } from "@/stores/game";

const businessStore = useBusinessStore();
const businessDB = BUSINESS_DB;

const buyBusiness = (businessId) => {
    businessStore.buyBusiness(businessId);
};

const getBusinessData = (typeId) => {
    return businessDB[typeId];
};
</script>

<style scoped>
.business-tab {
    display: flex;
    gap: 15px;
}
.business-shop, .business-owned {
    width: 50%;
}
.business-shop h3, .business-owned h3 {
    text-align: center;
    margin-bottom: 10px;
}
.shop-card, .owned-card {
    border: 1px solid #999;
    background: white;
    padding: 8px;
    margin-bottom: 8px;
}
.card-header {
    display: flex;
    justify-content: space-between;
    font-weight: bold;
    margin-bottom: 5px;
    border-bottom: 1px dashed #ccc;
    padding-bottom: 4px;
}
.card-title {
    color: #000080;
}
.card-cost {
    color: #8B0000;
}
.card-desc {
    font-size: 11px;
    color: #555;
    margin-bottom: 8px;
    font-style: italic;
}
.card-details {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    margin-bottom: 8px;
    background: #f0f0f0;
    padding: 4px;
}
.card-actions button {
    width: 100%;
    padding: 4px;
    font-size: 12px;
    cursor: pointer;
}
.owned-card {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.owned-income {
    color: #006400;
    font-weight: bold;
}
</style>
