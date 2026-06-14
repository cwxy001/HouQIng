Page({
  data: {
    locations: ['教一楼 1F', '教一楼 2F', '教一楼 3F', '教一楼 4F', '教一楼 5F', '教二楼 1F', '教二楼 2F', '教二楼 3F', '教二楼 4F', '教二楼 5F', '教三楼 1F', '教三楼 2F', '教三楼 3F', '教三楼 4F', '教三楼 5F', '计科楼 1F', '计科楼 2F', '计科楼 3F', '计科楼 4F', '计科楼 5F', '逸夫楼 1F', '逸夫楼 2F', '逸夫楼 3F', '逸夫楼 4F', '逸夫楼 5F'],
    locationIndex: 0,
    periods: [
      {label:'上午 1-2节', range:[1,2]},
      {label:'上午 3-4节', range:[3,4]},
      {label:'上午 第5节', range:[5]},
      {label:'下午 6-7节', range:[6,7]},
      {label:'下午 8-9节', range:[8,9]},
      {label:'晚上 10-11节', range:[10,11]},
      {label:'晚上 第12节', range:[12]}
    ],
    selectedPeriod: 0,
    buildingIndex: 0,
    rooms: []
  },
  onLoad() {
    this.doSearch();
  },
  onLocationChange(e) {
    const idx = parseInt(e.detail.value);
    this.setData({ locationIndex: idx });
    this.doSearch();
  },
  onPeriodChange(e) {
    const idx = parseInt(e.currentTarget.dataset.index);
    this.setData({ selectedPeriod: idx });
    this.doSearch();
  },
  doSearch() {
    const loc = this.data.locations[this.data.locationIndex];
    const period = this.data.periods[this.data.selectedPeriod];
    this.setData({ rooms: [loc + '01教室', loc + '03教室', loc + '05教室'] });
  }
});