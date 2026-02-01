<template>
  <div
    id="app"
    class="container"
    ref="app"
    :class="containerClass"
    :style="[zoom, grayscale, opacity]"
  >
    <!-- 顶部统计卡片 -->
    <div class="stats-cards" v-if="!isEdit && (showCost || showGains)">
      <div class="stat-card" v-if="showAmount || showCost">
        <div class="stat-header">
          <div class="stat-label">总持有资产</div>
          <button class="eye-btn" @click="hideAssetValue = !hideAssetValue" :title="hideAssetValue ? '显示金额' : '隐藏金额'">
            <svg v-if="!hideAssetValue" viewBox="0 0 1024 1024" width="16" height="16">
              <path d="M512 256c-192 0-352 128-416 320 64 192 224 320 416 320s352-128 416-320c-64-192-224-320-416-320z m0 576c-141.44 0-256-114.56-256-256s114.56-256 256-256 256 114.56 256 256-114.56 256-256 256z" fill="currentColor"/>
              <path d="M512 384c-70.4 0-128 57.6-128 128s57.6 128 128 128 128-57.6 128-128-57.6-128-128-128z" fill="currentColor"/>
            </svg>
            <svg v-else viewBox="0 0 1024 1024" width="16" height="16">
              <path d="M876.8 156.8c-8-8-20.8-8-28.8 0L640 364.8C595.2 342.4 547.2 332.8 512 332.8c-192 0-352 128-416 320 25.6 76.8 72 140.8 131.2 188.8L128 940.8c-8 8-8 20.8 0 28.8 4 4 8 4 14.4 4s10.4-1.6 14.4-4l748.8-748.8c8-8 8-20.8 0-28.8zM332.8 512c0-99.2 80-179.2 179.2-179.2 32 0 62.4 8 89.6 24L577.6 380.8c-20.8-8-41.6-12.8-65.6-12.8-76.8 0-140.8 64-140.8 140.8 0 24 6.4 44.8 14.4 65.6l-28 28c-16-24-25.6-52.8-25.6-89.6z m358.4 89.6c0 99.2-80 179.2-179.2 179.2-32 0-62.4-8-89.6-24l24-24c20.8 8 41.6 12.8 65.6 12.8 76.8 0 140.8-64 140.8-140.8 0-24-6.4-44.8-14.4-65.6l28-28c16 24 24.8 52.8 24.8 89.6z" fill="currentColor"/>
              <path d="M889.6 473.6c-25.6-76.8-72-140.8-131.2-188.8l-67.2 67.2c44.8 35.2 80 80 104 131.2-64 192-224 320-416 320-25.6 0-49.6-1.6-72-6.4l-73.6 73.6c48 16 99.2 24 145.6 24 192 0 352-128 416-320z" fill="currentColor"/>
            </svg>
          </button>
        </div>
        <div class="stat-value" v-if="!hideAssetValue">
          ¥ {{ formatNumber(allCostGains[0] >= 0 ? parseFloat(allCostGains[0]) + (isNaN(parseFloat(allCostGains[2])) ? 0 : parseFloat(allCostGains[2])) : 0) }}
        </div>
        <div class="stat-value stat-hidden" v-else>
          ****
        </div>
      </div>
      <div class="stat-card" :class="allGains[0] >= 0 ? 'gain-positive' : 'gain-negative'" v-if="showGains">
        <div class="stat-header">
          <div class="stat-label">当日预估盈亏</div>
          <button class="eye-btn" @click="hideGainsValue = !hideGainsValue" :title="hideGainsValue ? '显示盈亏' : '隐藏盈亏'">
            <svg v-if="!hideGainsValue" viewBox="0 0 1024 1024" width="16" height="16">
              <path d="M512 256c-192 0-352 128-416 320 64 192 224 320 416 320s352-128 416-320c-64-192-224-320-416-320z m0 576c-141.44 0-256-114.56-256-256s114.56-256 256-256 256 114.56 256 256-114.56 256-256 256z" fill="currentColor"/>
              <path d="M512 384c-70.4 0-128 57.6-128 128s57.6 128 128 128 128-57.6 128-128-57.6-128-128-128z" fill="currentColor"/>
            </svg>
            <svg v-else viewBox="0 0 1024 1024" width="16" height="16">
              <path d="M876.8 156.8c-8-8-20.8-8-28.8 0L640 364.8C595.2 342.4 547.2 332.8 512 332.8c-192 0-352 128-416 320 25.6 76.8 72 140.8 131.2 188.8L128 940.8c-8 8-8 20.8 0 28.8 4 4 8 4 14.4 4s10.4-1.6 14.4-4l748.8-748.8c8-8 8-20.8 0-28.8zM332.8 512c0-99.2 80-179.2 179.2-179.2 32 0 62.4 8 89.6 24L577.6 380.8c-20.8-8-41.6-12.8-65.6-12.8-76.8 0-140.8 64-140.8 140.8 0 24 6.4 44.8 14.4 65.6l-28 28c-16-24-25.6-52.8-25.6-89.6z m358.4 89.6c0 99.2-80 179.2-179.2 179.2-32 0-62.4-8-89.6-24l24-24c20.8 8 41.6 12.8 65.6 12.8 76.8 0 140.8-64 140.8-140.8 0-24-6.4-44.8-14.4-65.6l28-28c16 24 24.8 52.8 24.8 89.6z" fill="currentColor"/>
              <path d="M889.6 473.6c-25.6-76.8-72-140.8-131.2-188.8l-67.2 67.2c44.8 35.2 80 80 104 131.2-64 192-224 320-416 320-25.6 0-49.6-1.6-72-6.4l-73.6 73.6c48 16 99.2 24 145.6 24 192 0 352-128 416-320z" fill="currentColor"/>
            </svg>
          </button>
        </div>
        <div class="stat-value" v-if="!hideGainsValue">
          <span class="trend-icon">{{ allGains[0] >= 0 ? '↗' : '↘' }}</span>
          ¥ {{ allGains[0] >= 0 ? '+' : '' }}{{ parseFloat(allGains[0]).toLocaleString('zh', { minimumFractionDigits: 2 }) }}
          <span class="stat-percent" v-if="!isNaN(allGains[1])">({{ allGains[1] }}%)</span>
        </div>
        <div class="stat-value stat-hidden" v-else>
          <span class="trend-icon">{{ allGains[0] >= 0 ? '↗' : '↘' }}</span>
          ****
        </div>
      </div>
    </div>

    <div>
      <div
        class="tab-row"
        v-if="isGetStorage"
        v-loading="loadingInd"
        :element-loading-background="
          darkMode ? 'rgba(0, 0, 0, 0.9)' : 'rgba(255, 255, 255, 0.9)'
        "
        :style="seciList.length > 0 ? { minHeight: '55px' } : {}"
      >
        <div
          v-for="(el, index) in indFundData"
          :draggable="isEdit"
          class="tab-col indFund"
          :class="drag"
          :key="el.f12"
          @click.stop="!isEdit && indDetail(el)"
          @dragstart="handleDragStart($event, el)"
          @dragover.prevent="handleDragOver($event, el)"
          @dragenter="handleDragEnter($event, el, index)"
          @dragend="handleDragEnd($event, el)"
        >
          <h5>
            {{ el.f14 }}
            <span
              v-if="isEdit"
              @click="dltIndFund(index)"
              class="dltBtn edit red btn"
              >✖</span
            >
          </h5>
          <p :class="el.f3 >= 0 ? 'up' : 'down'">
            {{ el.f2
            }}<input
              v-if="isEdit && BadgeContent == 3"
              @click="sltInd(el)"
              :class="el.f13 + '.' + el.f12 == RealtimeIndcode ? 'slt' : ''"
              class="btn edit"
              style="margin-left:5px"
              value="✔"
              type="button"
            />
          </p>
          <p :class="el.f3 >= 0 ? 'up' : 'down'">
            {{ el.f4 }}&nbsp;&nbsp;{{ el.f3 }}%
          </p>
        </div>
        <div v-if="isEdit && indFundData.length < 4" class="tab-col">
          <div
            v-if="!showAddSeciInput"
            class="addSeci"
            @click="() => (showAddSeciInput = true)"
          >
            添加
          </div>
          <div v-else>
            <div style="padding-top:2px">
              <el-select
                size="mini"
                :popper-append-to-body="false"
                v-model="sltSeci"
                style="width:110px"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in userSeciList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </div>
            <div style="margin-top:4px">
              <input
                class="btn"
                type="button"
                value="取消"
                @click="() => (showAddSeciInput = false)"
              />
              <input class="btn" type="button" value="确定" @click="saveSeci" />
            </div>
          </div>
        </div>
      </div>
      
      <div class="ind-section-gap"></div>
      
      <div v-if="isEdit" class="input-row">
        <span>添加新基金:</span>
        <!-- <input v-model="fundcode" class="btn" type="text" placeholder="请输入基金代码" /> -->
        <el-select
          v-model="fundcode"
          multiple
          filterable
          :popper-append-to-body="false"
          remote
          size="mini"
          reserve-keyword
          @visible-change="selectChange"
          placeholder="请输入基金编码，支持按名称或编码搜索"
          :remote-method="remoteMethod"
          :loading="loading"
          style="width:300px"
        >
          <el-option
            v-for="item in searchOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
            <span style="float: left">{{ item.label }}</span>
            <span
              style="float: right; color: #8492a6; font-size: 13px;margim-right:20px;padding-right:15px"
              >{{ item.value }}</span
            >
          </el-option>
        </el-select>
        <input @click="save" class="btn" type="button" value="确定" />
      </div>
      <p v-if="isEdit" class="tips center">
        部分新发基金或QDII基金可以搜索到，但可能无法获取估值情况
      </p>
      <div
        v-if="isGetStorage"
        v-loading="loadingList"
        :element-loading-background="
          darkMode ? 'rgba(0, 0, 0, 0.9)' : 'rgba(255, 255, 255, 0.9)'
        "
        class="table-row"
        style="min-height:160px"
      >
        <table :class="tableHeight">
          <thead>
            <tr>
              <th class="align-left">基金名称/代码（{{ dataList.length }}）</th>
              <th v-if="showGSZ && !isEdit">估算净值</th>
              <th
                style="text-align:center"
                v-if="isEdit && (showCostRate || showCost)"
              >
                成本价
              </th>
              <th @click="sortList('amount')" v-if="showAmount" class="pointer">
                持有额
                <span :class="sortType.amount" class="down-arrow"></span>
              </th>
              <th
                @click="sortList('costGains')"
                v-if="showCost"
                class="pointer"
              >
                持有收益
                <span :class="sortType.costGains" class="down-arrow"></span>
              </th>
              <th
                @click="sortList('costGainsRate')"
                v-if="showCostRate"
                class="pointer"
              >
                持有收益率
                <span :class="sortType.costGainsRate" class="down-arrow"></span>
              </th>
              <th @click="sortList('gszzl')" class="pointer">
                涨跌幅
                <span :class="sortType.gszzl" class="down-arrow"></span>
              </th>
              <th @click="sortList('gains')" v-if="showGains" class="pointer">
                估算收益
                <span :class="sortType.gains" class="down-arrow"></span>
              </th>
              <th v-if="!isEdit">更新时间</th>
              <th
                style="text-align:center"
                v-if="
                  isEdit &&
                    (showAmount || showGains || showCost || showCostRate)
                "
              >
                持有份额
              </th>
              <th v-if="isEdit && BadgeContent == 1">特别关注</th>
              <th v-if="isEdit">删除</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(el, index) in dataList"
              :key="el.fundcode"
              :draggable="isEdit"
              :class="drag"
              @dragstart="handleDragStart($event, el)"
              @dragover.prevent="handleDragOver($event, el)"
              @dragenter="handleDragEnter($event, el, index)"
              @dragend="handleDragEnd($event, el)"
            >
              <td
                :class="
                  isEdit ? 'fundName-noclick align-left' : 'fundName align-left'
                "
                :title="el.name"
                @click.stop="!isEdit && fundDetail(el)"
              >
                <div class="fund-name-wrapper">
                  <span class="hasReplace-tip" v-if="el.hasReplace">✔</span>
                  <div class="fund-info">
                    <div class="fund-name">{{ el.name }}</div>
                    <div class="fund-code-row">
                      <span class="fund-code">{{ el.fundcode }}</span>
                      <span class="updated-tag" v-if="el.isUpdatedToday">已更新</span>
                    </div>
                  </div>
                </div>
              </td>
              <td v-if="showGSZ && !isEdit">{{ el.gsz }}</td>
              <td v-if="isEdit && (showCostRate || showCost)">
                <input
                  class="btn num"
                  placeholder="持仓成本价"
                  v-model="el.cost"
                  @input="changeCost(el, index)"
                  type="text"
                />
              </td>

              <td v-if="showAmount">
                {{
                  parseFloat(el.amount).toLocaleString("zh", {
                    minimumFractionDigits: 2,
                  })
                }}
              </td>
              <td v-if="showCost" :class="el.costGains >= 0 ? 'up' : 'down'">
                {{
                  parseFloat(el.costGains).toLocaleString("zh", {
                    minimumFractionDigits: 2,
                  })
                }}
              </td>
              <td
                v-if="showCostRate"
                :class="el.costGainsRate >= 0 ? 'up' : 'down'"
              >
                {{ el.cost > 0 ? el.costGainsRate + "%" : "" }}
              </td>
              <td :class="el.gszzl >= 0 ? 'up' : 'down'">{{ el.gszzl }}%</td>
              <td v-if="showGains" :class="el.gains >= 0 ? 'up' : 'down'">
                {{
                  parseFloat(el.gains).toLocaleString("zh", {
                    minimumFractionDigits: 2,
                  })
                }}
              </td>
              <td v-if="!isEdit">
                {{ el.jzrq ? el.jzrq.substr(5, 5) : '--' }}
              </td>
              <th
                style="text-align:center"
                v-if="
                  isEdit &&
                    (showAmount || showGains || showCost || showCostRate)
                "
              >
                <input
                  class="btn num"
                  placeholder="输入持有份额"
                  v-model="el.num"
                  @input="changeNum(el, index)"
                  type="text"
                />
              </th>
              <td v-if="isEdit && BadgeContent == 1">
                <input
                  @click="slt(el.fundcode)"
                  :class="el.fundcode == RealtimeFundcode ? 'slt' : ''"
                  class="btn edit"
                  value="✔"
                  type="button"
                />
              </td>
              <td v-if="isEdit">
                <input
                  @click="dlt(el.fundcode)"
                  class="btn red edit"
                  value="✖"
                  type="button"
                />
              </td>
            </tr>
          </tbody>
        </table>

        <!-- <table :class="tableHeight" class="detailTable">
          <thead>
            <tr>
              <th class="align-left">
                <div>基金名称</div>
                <p>基金编码</p>
              </th>
              <th>
                <div>持有收益率</div>
                <p>持有收益</p>
              </th>
              <th>
                <div>估算涨幅</div>
                <p>估算收益</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(el, index) in dataList"
              :key="el.fundcode"
              :draggable="isEdit"
              :class="drag"
              @dragstart="handleDragStart($event, el)"
              @dragover.prevent="handleDragOver($event, el)"
              @dragenter="handleDragEnter($event, el, index)"
              @dragend="handleDragEnd($event, el)"
            >
              <td
                :class="
                  isEdit ? 'fundName-noclick align-left' : 'fundName align-left'
                "
                :title="el.name"
                @click.stop="!isEdit && fundDetail(el)"
              >
                <div>{{ el.name }}</div>
                <p>{{ el.fundcode }}</p>
              </td>
              <td :class="el.costGains >= 0 ? 'up' : 'down'">
                <div>{{ el.cost > 0 ? el.costGainsRate + "%" : "" }}</div>
                <p>
                  {{
                  parseFloat(el.costGains).toLocaleString("zh", {
                    minimumFractionDigits: 2,
                  })
                }}
                </p>
              </td>
              <td :class="el.gszzl >= 0 ? 'up' : 'down'">
                <div>{{ el.gszzl }}%</div>
                <p>
                  {{
                    parseFloat(el.gains).toLocaleString("zh", {
                      minimumFractionDigits: 2,
                    })
                  }}
                </p>
              </td>
            </tr>
          </tbody>
        </table> -->
      </div>
    </div>
    <p v-if="isEdit" class="tips">
      特别关注功能介绍：指定一个基金，在程序图标中以角标的形式实时更新，请在设置中选择角标类型与内容。
    </p>

    <div v-show="isEdit" class="input-row gear-input-row">
      <el-switch
        v-model="darkMode"
        @change="changeDarkMode"
        active-color="#484848"
        inactive-color="#13ce66"
        inactive-text="标准模式"
        active-text="暗色模式"
      >
      </el-switch>
      <span class="slider-title">界面灰度：</span>
      <el-slider
        class="slider"
        v-model="grayscaleValue"
        @change="changeGrayscaleValue"
        :format-tooltip="formatTooltip"
      ></el-slider>
      <span class="slider-title">透明度：</span>
      <el-slider
        class="slider"
        :max="90"
        v-model="opacityValue"
        @change="changeOpacityValue"
        :format-tooltip="formatTooltip"
      ></el-slider>
      <!-- <input v-model="containerWidth" type="number" />
      <input v-model="containerHeight" type="number" /> -->
    </div>

    <div class="input-row">
      <input class="btn" type="button" @click="market" value="行情中心" />
      <input
        class="btn"
        v-if="isDuringDate"
        type="button"
        :value="isLiveUpdate ? '暂停更新' : '实时更新'"
        :title="
          isLiveUpdate ? '正在实时更新，点击暂停' : '已暂停，点击切换为实时更新'
        "
        @click="changeLiveUpdate"
      />
      <input class="btn" v-if="!isDuringDate" type="button" value="休市中" />
      <input
        class="btn"
        type="button"
        :value="isEdit ? '完成编辑' : '编辑'"
        @click="isEdit = !isEdit"
      />
      <input class="btn" type="button" value="设置" @click="option" />
      <input class="btn" type="button" value="日志" @click="changelog" />
      <input
        class="btn primary"
        type="button"
        title="φ(>ω<*)"
        value="打赏"
        @click="reward"
      />
    </div>
    <!-- <div class="input-row" v-if="showCost || showGains">
      <input
        v-if="showGains"
        class="btn"
        :class="allGains[0] >= 0 ? 'btn-up' : 'btn-down'"
        type="button"
        :title="
          allGains[0] >= 0 ? 'd=====(￣▽￣*)b 赞一个' : '∑(っ°Д°;)っ 大事不好啦'
        "
        :value="
          '日收益：' +
            parseFloat(allGains[0]).toLocaleString('zh', {
              minimumFractionDigits: 2,
            }) +
            (isNaN(allGains[1]) ? '' : '（' + allGains[1] + '%）')
        "
      />
      <input
        v-if="showCost"
        class="btn"
        :class="allCostGains[0] >= 0 ? 'btn-up' : 'btn-down'"
        type="button"
        :title="
          allCostGains[0] >= 0
            ? 'd=====(￣▽￣*)b 赞一个'
            : '∑(っ°Д°;)っ 大事不好啦'
        "
        :value="
          '持有收益：' +
            parseFloat(allCostGains[0]).toLocaleString('zh', {
              minimumFractionDigits: 2,
            }) +
            (isNaN(allCostGains[1]) ? '' : '（' + allCostGains[1] + '%）')
        "
      />
    </div> -->
    <div
      class="refresh"
      :class="{ isRefresh: isRefresh }"
      title="手动刷新数据"
      @click="refresh"
    >
      <i class="el-icon-refresh"></i>
    </div>
    <market
      :darkMode="darkMode"
      @close="closeCharts"
      ref="marketShadow"
    ></market>
    <ind-detail @close="closeCharts" :darkMode="darkMode" ref="indDetail">
    </ind-detail>
    <fund-detail
      @close="closeCharts"
      :fund="sltFund"
      :darkMode="darkMode"
      ref="fundDetail"
    ></fund-detail>
    <reward @close="rewardShadow = false" ref="reward"></reward>
    <change-log
      @close="closeChangelog"
      :darkMode="darkMode"
      ref="changelog"
      :top="30"
    ></change-log>
    <!-- 设置弹窗 -->
    <div v-if="optionShadow" class="shadow" @click.self="optionShadow = false">
      <div class="option-box">
        <div class="option-header">
          <div class="option-title">
            <svg class="icon" viewBox="0 0 1024 1024" width="20" height="20">
              <path d="M512.5 390.6c-29.9 0-57.9 11.6-79.1 32.8-21.1 21.2-32.8 49.2-32.8 79.1 0 29.9 11.7 57.9 32.8 79.1 21.2 21.1 49.2 32.8 79.1 32.8 29.9 0 57.9-11.7 79.1-32.8 21.1-21.2 32.8-49.2 32.8-79.1 0-29.9-11.7-57.9-32.8-79.1-21.2-21.2-49.2-32.8-79.1-32.8zm0 179.2c-21.5 0-41.7-8.4-56.9-23.5-15.2-15.2-23.5-35.4-23.5-56.9s8.4-41.7 23.5-56.9c15.2-15.2 35.4-23.5 56.9-23.5 21.5 0 41.7 8.4 56.9 23.5 15.2 15.2 23.5 35.4 23.5 56.9s-8.4 41.7-23.5 56.9c-15.2 15.1-35.4 23.5-56.9 23.5z" fill="currentColor"/>
              <path d="M854.3 758.2l-77.4-77.4c-5.3-5.3-12.5-8.3-20-8.3h-27.4c13.5-21.2 21.2-46.3 21.2-73.1 0-29.4-9.1-56.8-24.8-79.4l27-27c3.1-3.1 4.8-7.3 4.8-11.7 0-4.4-1.7-8.5-4.8-11.7L697.6 414c-3.1-3.1-7.3-4.8-11.7-4.8-4.4 0-8.5 1.7-11.7 4.8l-27 27c-22.6-15.7-50-24.8-79.4-24.8-26.8 0-51.9 7.7-73.1 21.2v-27.4c0-7.5-3-14.7-8.3-20l-77.4-77.4c-5.3-5.3-12.5-8.3-20-8.3h-73.1c-7.5 0-14.7 3-20 8.3L218.5 390c-5.3 5.3-8.3 12.5-8.3 20v73.1c0 7.5 3 14.7 8.3 20l77.4 77.4c5.3 5.3 12.5 8.3 20 8.3h27.4c-13.5 21.2-21.2 46.3-21.2 73.1 0 29.4 9.1 56.8 24.8 79.4l-27 27c-6.5 6.5-6.5 17 0 23.5l55.4 55.4c3.1 3.1 7.3 4.8 11.7 4.8 4.4 0 8.5-1.7 11.7-4.8l27-27c22.6 15.7 50 24.8 79.4 24.8 26.8 0 51.9-7.7 73.1-21.2v27.4c0 7.5 3 14.7 8.3 20l77.4 77.4c5.3 5.3 12.5 8.3 20 8.3h73.1c7.5 0 14.7-3 20-8.3l77.4-77.4c5.3-5.3 8.3-12.5 8.3-20v-73.1c0-7.6-3-14.8-8.3-20.1z" fill="currentColor"/>
            </svg>
            <span>显示设置</span>
          </div>
          <button class="close-btn" @click="optionShadow = false">
            <svg viewBox="0 0 1024 1024" width="16" height="16">
              <path d="M563.8 512l262.5-312.9c4.4-5.2.7-13.1-6.1-13.1h-79.8c-4.7 0-9.2 2.1-12.3 5.7L511.6 449.8 295.1 191.7c-3-3.6-7.5-5.7-12.3-5.7H203c-6.8 0-10.5 7.9-6.1 13.1L459.4 512 196.9 824.9c-4.4 5.2-.7 13.1 6.1 13.1h79.8c4.7 0 9.2-2.1 12.3-5.7l216.5-258.1 216.5 258.1c3 3.6 7.5 5.7 12.3 5.7h79.8c6.8 0 10.5-7.9 6.1-13.1L563.8 512z" fill="currentColor"/>
            </svg>
          </button>
        </div>
        
        <div class="option-content">
          <div class="option-section">
            <div class="section-title">基金列表展示设置</div>
            <div class="option-item">
              <span>显示估算净值</span>
              <el-switch 
                v-model="showGSZ" 
                @change="changeOptionValue('showGSZ')"
                active-color="#5b8ff9"
              ></el-switch>
            </div>
            <div class="option-item">
              <span>显示持有金额</span>
              <el-switch 
                v-model="showAmount" 
                @change="changeOptionValue('showAmount')"
                active-color="#5b8ff9"
              ></el-switch>
            </div>
            <!-- <div class="option-item">
              <span>显示估值收益</span>
              <el-switch 
                v-model="showGains" 
                @change="changeOptionValue('showGains')"
                active-color="#5b8ff9"
              ></el-switch>
            </div> -->
            <div class="option-item">
              <span>显示持有收益</span>
              <el-switch 
                v-model="showCost" 
                @change="changeOptionValue('showCost')"
                active-color="#5b8ff9"
              ></el-switch>
            </div>
            <div class="option-item">
              <span>显示持有收益率</span>
              <el-switch 
                v-model="showCostRate" 
                @change="changeOptionValue('showCostRate')"
                active-color="#5b8ff9"
              ></el-switch>
            </div>
          </div>
          
          <div class="option-tips">
            <svg class="tips-icon" viewBox="0 0 1024 1024" width="14" height="14">
              <path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" fill="currentColor"/>
              <path d="M464 336a48 48 0 1 0 96 0 48 48 0 1 0-96 0zm72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z" fill="currentColor"/>
            </svg>
            在编辑模式下，输入持有份额可计算估值收益，输入持仓成本可计算持有收益
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
const { version } = require("../../package.json");
import reward from "../common/reward";
import indDetail from "../common/indDetail";
import fundDetail from "../common/fundDetail";
import changeLog from "../common/changeLog";
import market from "../common/market";
//防抖
let timeout = null;
function debounce(fn, wait = 700) {
  if (timeout !== null) clearTimeout(timeout);
  timeout = setTimeout(fn, wait);
}

export default {
  components: {
    reward,
    fundDetail,
    indDetail,
    changeLog,
    market,
  },
  data() {
    return {
      isEdit: false,
      fundcode: "",
      isAdd: false,
      indFundData: [],
      isLiveUpdate: false,
      isDuringDate: false,
      RealtimeFundcode: null,
      RealtimeIndcode: null,
      dataList: [],
      dataListDft: [],
      myVar: null,
      myVar1: null,
      rewardShadow: false,
      checked: "wepay",
      showGains: true,  // 默认显示估值收益
      showAmount: true,  // 默认显示持有金额
      showCost: true,   // 默认显示持有收益
      showCostRate: false,
      showGSZ: false,
      fundList: ["001618"],
      fundListM: [],
      sortType: {
        gszzl: "none",
        amount: "none",
        gains: "none",
        costGains: "none",
        costGainsRate: "none",
      },
      sortTypeObj: {
        name: null,
        value: null,
      },
      searchOptions: [],
      value: [],
      list: [],
      loading: false,
      dragging: null,
      showAddSeciInput: false,
      seciList: ["1.000001", "1.000300", "0.399001", "0.399006"],
      allSeciList: [
        {
          value: "1.000001",
          label: "上证指数",
        },
        {
          value: "1.000300",
          label: "沪深300",
        },
        {
          value: "0.399001",
          label: "深证成指",
        },
        {
          value: "1.000688",
          label: "科创50",
        },
        {
          value: "0.399006",
          label: "创业板指",
        },
        {
          value: "0.399005",
          label: "中小板指",
        },
        {
          value: "100.HSI",
          label: "恒生指数",
        },
        {
          value: "100.DJIA",
          label: "道琼斯",
        },
        {
          value: "100.NDX",
          label: "纳斯达克",
        },
        {
          value: "100.SPX",
          label: "标普500",
        },
      ],
      sltSeci: "",
      darkMode: false,
      normalFontSize: false,
      diyContainer: false,
      containerWidth: 790,
      containerHeight: 590,
      detailShadow: false,
      changelogShadow: false,
      sltFund: {},
      sltIndCode: "",
      localVersion: version,
      BadgeContent: 1,
      showBadge: 1,
      userId: null,
      loadingInd: false,
      loadingList: true,
      isGetStorage: false,
      zoom: {
        zoom: 1,
      },
      grayscale: {},
      grayscaleValue: 0,
      opacity: {},
      opacityValue: 0,
      isRefresh: false,
      marketShadow: false,
      optionShadow: false,
      hideAssetValue: false,  // 隐藏总资产
      hideGainsValue: false,  // 隐藏今日盈亏
    };
  },
  mounted() {
    setTimeout(() => {
      let aa = window.screen.width;
      let bb = this.$refs.app.clientWidth;
      if (aa < bb) {
        this.zoom = {
          zoom: aa / bb,
        };
      }
    }, 10);
    this.init();
  },
  computed: {
    allGains() {
      let allGains = 0;
      let allNum = 0;
      this.dataList.forEach((val) => {
        allGains += parseFloat(val.gains);
        allNum += parseFloat(val.amount);
      });
      allGains = allGains.toFixed(2);
      let allGainsRate = ((allGains * 100) / allNum).toFixed(2);
      return [allGains, allGainsRate];
    },
    allCostGains() {
      let allCostGains = 0;
      let allNum = 0;
      let totalAmount = 0; // 总持有金额
      this.dataList.forEach((val) => {
        allCostGains += parseFloat(val.costGains);
        allNum += parseFloat(val.amount);
        totalAmount += parseFloat(val.amount);
      });
      allCostGains = allCostGains.toFixed(2);
      let allCostGainsRate = (
        (allCostGains * 100) /
        (allNum - allCostGains)
      ).toFixed(2);
      return [allCostGains, allCostGainsRate, totalAmount.toFixed(2)];
    },
    containerClass() {
      let className = "";
      if (this.normalFontSize) {
        className += "normalFontSize ";
      }
      if (this.darkMode) {
        className += "darkMode ";
      }
      if (this.changelogShadow) {
        className += "changelog-container";
      } else if (this.rewardShadow) {
        className += "more-height";
      } else if (this.detailShadow) {
        className += "detail-container";
      } else if (this.isEdit) {
        className += "more-width";
      } else {
        let tablist = [
          this.showAmount,
          this.showGains,
          this.showCost,
          this.showCostRate,
          this.showGSZ,
        ];
        let num = 0;
        tablist.forEach((val) => {
          if (val) {
            num++;
          }
        });
        className += "num-width-" + num;
      }
      return className;
    },
    userSeciList() {
      return this.allSeciList.filter((val) => {
        return this.seciList.indexOf(val.value) == -1;
      });
    },
    tableHeight() {
      if (this.isEdit) {
        return "table-more-height";
      }
    },
    drag() {
      if (this.isEdit) {
        return "table-drag";
      } else {
        return "";
      }
    },
  },
  watch: {
    //编辑状态停止更新
    isEdit(val) {
      if (val) {
        clearInterval(this.myVar);
        clearInterval(this.myVar1);
        this.dataList = [...this.dataListDft];
        for (const key in this.sortType) {
          if (this.sortType.hasOwnProperty(key)) {
            this.sortType[key] = "none";
          }
        }
      } else {
        this.checkInterval();
      }
    },
  },
  methods: {
    formatNumber(num) {
      return parseFloat(num).toLocaleString('zh', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    },
    refresh() {
      this.init();
      this.isRefresh = true;
      setTimeout(() => {
        this.isRefresh = false;
      }, 1500);
    },
    formatTooltip(val) {
      return val + "%";
    },
    changeGrayscaleValue(val) {
      this.grayscale = {
        filter: "grayscale(" + val / 100 + ")",
      };
      chrome.storage.sync.set({
        grayscaleValue: this.grayscaleValue,
      });
    },
    changeOpacityValue(val) {
      this.opacity = {
        opacity: 1 - val / 100,
      };
      chrome.storage.sync.set({
        opacityValue: this.opacityValue,
      });
    },
    init() {
      chrome.storage.sync.get(
        [
          "RealtimeFundcode",
          "RealtimeIndcode",
          "fundListM",
          "showAmount",
          "showGains",
          "fundList",
          "seciList",
          "darkMode",
          "normalFontSize",
          "isLiveUpdate",
          "showCost",
          "showCostRate",
          "showGSZ",
          "version",
          "showBadge",
          "BadgeContent",
          "userId",
          "grayscaleValue",
          "opacityValue",
          "sortTypeObj",
        ],
        (res) => {
          this.fundList = res.fundList ? res.fundList : this.fundList;
          if (res.fundListM) {
            this.fundListM = res.fundListM;
          } else {
            for (const fund of this.fundList) {
              let val = {
                code: fund,
                num: 0,
              };
              this.fundListM.push(val);
            }
            chrome.storage.sync.set({
              fundListM: this.fundListM,
            });
          }
          if (res.userId) {
            this.userId = res.userId;
          } else {
            this.userId = this.getGuid();
            chrome.storage.sync.set({
              userId: this.userId,
            });
          }
          this.darkMode = res.darkMode ? res.darkMode : false;
          this.normalFontSize = res.normalFontSize ? res.normalFontSize : false;
          this.seciList = res.seciList ? res.seciList : this.seciList;
          this.showAmount = res.showAmount ? res.showAmount : false;
          this.showGains = res.showGains ? res.showGains : false;
          this.RealtimeFundcode = res.RealtimeFundcode;
          this.RealtimeIndcode = res.RealtimeIndcode;
          this.isLiveUpdate = res.isLiveUpdate ? res.isLiveUpdate : false;
          this.showCost = res.showCost ? res.showCost : false;
          this.showCostRate = res.showCostRate ? res.showCostRate : false;
          this.showGSZ = res.showGSZ ? res.showGSZ : false;
          this.BadgeContent = res.BadgeContent ? res.BadgeContent : 1;
          this.showBadge = res.showBadge ? res.showBadge : 1;
          this.grayscaleValue = res.grayscaleValue ? res.grayscaleValue : 0;
          this.opacityValue = res.opacityValue ? res.opacityValue : 0;
          this.sortTypeObj = res.sortTypeObj ? res.sortTypeObj : {};

          if (this.seciList.length > 0) {
            this.loadingInd = true;
          }

          this.grayscale = {
            filter: "grayscale(" + this.grayscaleValue / 100 + ")",
          };
          this.opacity = {
            opacity: 1 - this.opacityValue / 100,
          };

          this.isGetStorage = true;
          this.getIndFundData();
          this.getData();
          this.checkInterval(true);

          let ver = res.version ? res.version : "1.0.0";
          // if (ver != this.localVersion) {
          //   this.changelog();
          // }
        }
      );
    },
    getGuid() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(
        c
      ) {
        var r = (Math.random() * 16) | 0,
          v = c == "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    },
    indDetail(val) {
      // this.sltIndCode = val.f13 + "." + val.f12;
      this.detailShadow = true;
      this.$refs.indDetail.init(val);
    },
    fundDetail(val) {
      this.sltFund = val;
      this.detailShadow = true;
      this.$refs.fundDetail.init();
    },
    closeCharts() {
      this.detailShadow = false;
    },
    market() {
      this.detailShadow = true;
      this.$refs.marketShadow.init();
    },
    checkInterval(isFirst) {
      clearInterval(this.myVar);
      clearInterval(this.myVar1);
      // 网页应用版本：使用本地时间判断交易时间
      const now = new Date();
      const day = now.getDay();
      const hour = now.getHours();
      const minute = now.getMinutes();
      const time = hour * 60 + minute;
      // 周一到周五 9:30-15:00 为交易时间
      this.isDuringDate = day >= 1 && day <= 5 &&
        time >= 9 * 60 + 30 && time < 15 * 60;

      if (this.isLiveUpdate && this.isDuringDate) {
        if (!isFirst) {
          this.getIndFundData();
          this.getData();
        }
        this.myVar = setInterval(() => {
          this.getIndFundData();
        }, 5 * 1000);
        this.myVar1 = setInterval(() => {
          this.getData();
        }, 60 * 1000);
      } else {
        clearInterval(this.myVar);
        clearInterval(this.myVar1);
      }
    },
    selectChange() {
      this.searchOptions = [];
    },
    remoteMethod(query) {
      if (query !== "") {
        this.loading = true;
        let url =
          "/api/proxy/fundsuggest/FundSearch/api/FundSearchAPI.ashx?&m=9&key=" +
          query +
          "&_=" +
          new Date().getTime();
        // let url =
        //   "https://fundsuggest.eastmoney.com/FundSearch/api/FundSearchAPI.ashx?&m=9&key=" +
        //   query +
        //   "&_=" +
        //   new Date().getTime();
        this.$axios.get(url).then((res) => {
          this.searchOptions = res.data.Datas.filter((val) => {
            let hasCode = this.fundListM.some((currentValue, index, array) => {
              return currentValue.code == val.CODE;
            });
            return !hasCode;
          }).map((val) => {
            return {
              value: val.CODE,
              label: val.NAME,
            };
          });
          this.loading = false;
        });
      } else {
        this.searchOptions = [];
      }
    },

    option() {
      // 网页应用版本：显示设置弹窗
      this.optionShadow = true;
    },
    changeOptionValue(key) {
      let obj = {};
      obj[key] = this[key];
      chrome.storage.sync.set(obj);
    },
    reward() {
      this.rewardShadow = true;
      this.$refs.reward.init();
    },
    changelog() {
      this.changelogShadow = true;
      this.$refs.changelog.init();
    },
    closeChangelog() {
      this.changelogShadow = false;
      chrome.storage.sync.set({
        version: this.localVersion,
      });
    },
    sortList(type) {
      for (const key in this.sortType) {
        if (this.sortType.hasOwnProperty(key)) {
          if (key != type) {
            this.sortType[key] = "none";
          }
        }
      }
      this.sortType[type] =
        this.sortType[type] == "desc"
          ? "asc"
          : this.sortType[type] == "asc"
          ? "none"
          : "desc";
      if (this.sortType[type] == "none") {
        this.dataList = [...this.dataListDft];
      } else {
        this.dataList = this.dataList.sort(
          this.compare(type, this.sortType[type])
        );
      }
      this.sortTypeObj = {
        name: type,
        type: this.sortType[type],
      };
      chrome.storage.sync.set({
        sortTypeObj: this.sortTypeObj,
      });
    },
    compare(property, type) {
      return function(obj1, obj2) {
        var val1 = obj1[property];
        var val2 = obj2[property];
        if (type == "asc") {
          return val1 - val2;
        } else {
          return val2 - val1;
        }
      };
    },

    changeDarkMode() {
      chrome.storage.sync.set({
        darkMode: this.darkMode,
      });
    },
    changeLiveUpdate() {
      chrome.storage.sync.set(
        {
          isLiveUpdate: !this.isLiveUpdate,
        },
        () => {
          this.isLiveUpdate = !this.isLiveUpdate;
          this.checkInterval();
        }
      );
    },
    saveSeci() {
      this.seciList.push(this.sltSeci);
      chrome.storage.sync.set(
        {
          seciList: this.seciList,
        },
        () => {
          this.sltSeci = "";
          this.getIndFundData();
        }
      );
    },
    dltIndFund(ind) {
      this.seciList.splice(ind, 1);
      chrome.storage.sync.set(
        {
          seciList: this.seciList,
        },
        () => {
          this.getIndFundData();
        }
      );
    },
    getIndFundData() {
      let seciListStr = this.seciList.join(",");
      // let url =
      //   "https://push2.eastmoney.com/api/qt/ulist.np/get?fltt=2&fields=f2,f3,f4,f12,f13,f14&secids=" +
      //   seciListStr +
      //   "&_=" +
      //   new Date().getTime();
      let url = "/api/proxy/push2/api/qt/ulist.np/get?fltt=2&fields=f2,f3,f4,f12,f13,f14&secids=" + 
        seciListStr + 
        "&_=" + 
        new Date().getTime();
      this.$axios.get(url).then((res) => {
        this.loadingInd = false;
        this.indFundData = res.data.data.diff;
      });
    },
    getData(type) {
      console.log('getData called, type:', type, 'fundListM:', this.fundListM);
      let fundlist = this.fundListM.map((val) => val.code).join(",");
      console.log('fundlist string:', fundlist);
      let url = "/api/proxy/fundmobapi/FundMNewApi/FundMNFInfo?pageIndex=1&pageSize=200&plat=Android&appType=ttjj&product=EFund&Version=1&deviceid=" + this.userId + "&Fcodes=" + fundlist;
      console.log('API URL:', url);
      // let url =
      //   "https://fundmobapi.eastmoney.com/FundMNewApi/FundMNFInfo?pageIndex=1&pageSize=200&plat=Android&appType=ttjj&product=EFund&Version=1&deviceid=" +
      //   this.userId +
      //   "&Fcodes=" +
      //   fundlist;
      this.$axios
        .get(url)
        .then((res) => {
          console.log('API response:', res.data);
          this.loadingList = false;
          let data = res.data.Datas;
          this.dataList = [];
          let dataList = [];

          data.forEach((val) => {
            // 获取当前实际日期（格式：YYYY-MM-DD）
            const today = new Date();
            const currentDate = today.getFullYear() + '-' + 
                               String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                               String(today.getDate()).padStart(2, '0');
            
            let data = {
              fundcode: val.FCODE,
              name: val.SHORTNAME,
              jzrq: val.PDATE,  // 使用PDATE作为更新时间
              dwjz: isNaN(val.NAV) ? null : val.NAV,
              gsz: isNaN(val.GSZ) ? null : val.GSZ,
              gszzl: isNaN(val.GSZZL) ? 0 : val.GSZZL,
              gztime: val.GZTIME,
              isUpdatedToday: false,  // 是否当日已更新
            };
            
            // 判断是否当日已更新：NAVCHGRT有值且PDATE等于实际当前日期
            if (val.NAVCHGRT && val.NAVCHGRT !== '--' && !isNaN(val.NAVCHGRT) && 
                val.PDATE && val.PDATE === currentDate) {
              data.isUpdatedToday = true;
            }
            
            // 优先使用NAVCHGRT（实际涨跌幅），没有时使用GSZZL（估算涨跌幅）
            if (val.NAVCHGRT && val.NAVCHGRT !== '--' && !isNaN(val.NAVCHGRT)) {
              data.gszzl = parseFloat(val.NAVCHGRT);
              data.gsz = val.NAV;
              data.hasReplace = true;
            } else if (val.PDATE != "--" && val.GZTIME && val.PDATE == val.GZTIME.substr(0, 10)) {
              data.gsz = val.NAV;
              data.gszzl = isNaN(val.NAVCHGRT) ? 0 : val.NAVCHGRT;
              data.hasReplace = true;
            }

            let slt = this.fundListM.filter(
              (item) => item.code == data.fundcode
            );
            data.num = slt[0].num;
            data.cost = slt[0].cost;
            data.amount = this.calculateMoney(data);
            data.gains = this.calculate(data, data.hasReplace);
            data.costGains = this.calculateCost(data);
            data.costGainsRate = this.calculateCostRate(data);

            if (data.fundcode == this.RealtimeFundcode) {
              if (this.showBadge == 1) {
                if (this.BadgeContent == 1) {
                  // 网页应用版本：无需发送消息到扩展
                }
              }
            }

            dataList.push(data);
          });
          if (this.showBadge == 1) {
            if (this.BadgeContent == 2) {
              // 网页应用版本：无需发送消息到扩展
            }
          }

          this.dataListDft = [...dataList];
          if (type == "add") {
            this.dataList = dataList;
          } else if (this.sortTypeObj.type != "none") {
            this.sortType[this.sortTypeObj.name] = this.sortTypeObj.type;
            this.dataList = dataList.sort(
              this.compare(this.sortTypeObj.name, this.sortTypeObj.type)
            );
          } else {
            this.dataList = dataList;
          }
          console.log('dataList updated:', this.dataList);
        })
        .catch((error) => {
          console.error('getData API error:', error);
        });
    },
    changeNum(item, ind) {
      debounce(() => {
        for (let fund of this.fundListM) {
          if (fund.code == item.fundcode) {
            fund.num = item.num;
          }
        }
        chrome.storage.sync.set(
          {
            fundListM: this.fundListM,
          },
          () => {
            item.amount = this.calculateMoney(item);
            item.gains = this.calculate(item, item.hasReplace);
            item.costGains = this.calculateCost(item);
            // 网页应用版本：无需发送消息到扩展
          }
        );
      });
    },
    changeCost(item, ind) {
      debounce(() => {
        for (let fund of this.fundListM) {
          if (fund.code == item.fundcode) {
            fund.cost = item.cost;
          }
        }
        chrome.storage.sync.set(
          {
            fundListM: this.fundListM,
          },
          () => {
            item.costGains = this.calculateCost(item);
            item.costGainsRate = this.calculateCostRate(item);
          }
        );
      });
    },
    calculateMoney(val) {
      let sum = (val.dwjz * val.num).toFixed(2);
      return sum;
    },
    calculate(val, hasReplace) {
      var sum = 0;
      let num = val.num ? val.num : 0;
      if (hasReplace) {
        sum = ((val.dwjz - val.dwjz / (1 + val.gszzl * 0.01)) * num).toFixed(2);
      } else {
        if (val.gsz) {
          sum = ((val.gsz - val.dwjz) * num).toFixed(2);
        }
      }
      return sum;
    },
    calculateCost(val) {
      if (val.cost) {
        let sum = ((val.dwjz - val.cost) * val.num).toFixed(2);
        return sum;
      } else {
        return 0;
      }
    },
    calculateCostRate(val) {
      if (val.cost && val.cost != 0) {
        let sum = (((val.dwjz - val.cost) / val.cost) * 100).toFixed(2);
        return sum;
      } else {
        return 0;
      }
    },
    save() {
      console.log('save called, fundcode:', this.fundcode);
      if (!this.fundcode || this.fundcode.length === 0) {
        console.warn('fundcode is empty');
        return;
      }
      this.fundcode.forEach((code) => {
        let val = {
          code: code,
          num: 0,
        };
        this.fundListM.push(val);
      });

      console.log('fundListM after push:', this.fundListM);
      chrome.storage.sync.set(
        {
          fundListM: this.fundListM,
        },
        () => {
          console.log('storage saved, calling getData("add")');
          this.fundcode = [];
          this.getData("add");
          // 网页应用版本：无需发送消息到扩展
        }
      );
    },
    sltInd(val) {
      let code = val.f13 + "." + val.f12;
      if (code == this.RealtimeIndcode) {
        chrome.storage.sync.set(
          {
            RealtimeIndcode: null,
          },
          () => {
            this.RealtimeIndcode = null;
            // 网页应用版本：无需发送消息到扩展
          }
        );
      } else {
        chrome.storage.sync.set(
          {
            RealtimeIndcode: code,
          },
          () => {
            this.RealtimeIndcode = code;
            // 网页应用版本：无需发送消息到扩展
          }
        );
      }
    },
    slt(id) {
      if (id == this.RealtimeFundcode) {
        chrome.storage.sync.set(
          {
            RealtimeFundcode: null,
          },
          () => {
            this.RealtimeFundcode = null;
            // 网页应用版本：无需发送消息到扩展
          }
        );
      } else {
        chrome.storage.sync.set(
          {
            RealtimeFundcode: id,
          },
          () => {
            this.RealtimeFundcode = id;
            // 网页应用版本：无需发送消息到扩展
          }
        );
      }
    },
    dlt(id) {
      this.fundListM = this.fundListM.filter(function(ele) {
        return ele.code != id;
      });

      if (id == this.RealtimeFundcode) {
        chrome.storage.sync.set(
          {
            RealtimeFundcode: null,
          },
          () => {
            this.RealtimeFundcode = null;
            if (this.BadgeContent == 1) {
              // 网页应用版本：无需发送消息到扩展
            }
          }
        );
      }
      chrome.storage.sync.set(
        {
          fundListM: this.fundListM,
        },
        () => {
          this.dataList = this.dataList.filter(function(ele) {
            return ele.fundcode != id;
          });
          if (this.BadgeContent == 2) {
            // 网页应用版本：无需发送消息到扩展
          }
        }
      );
    },
    handleDragStart(e, item) {
      this.dragging = item;
    },
    handleDragOver(e) {
      e.dataTransfer.dropEffect = "move";
    },
    handleDragEnd(e, item) {
      this.dragging = null;
      if (item.fundcode) {
        chrome.storage.sync.set(
          {
            fundListM: this.fundListM,
          },
          () => {}
        );
      } else if (item.f12) {
        chrome.storage.sync.set(
          {
            seciList: this.seciList,
          },
          () => {}
        );
      }
    },
    handleDragEnter(e, item, index) {
      // 基金排序
      if (this.dragging && this.dragging.fundcode && item.fundcode) {
        e.dataTransfer.effectAllowed = "move";
        if (item.fundcode === this.dragging.fundcode) {
          return;
        }
        const newItems = [...this.fundListM];
        const src = newItems.findIndex((n) => n.code == this.dragging.fundcode);
        const dst = newItems.findIndex((n) => n.code == item.fundcode);
        // // 替换
        newItems.splice(dst, 0, ...newItems.splice(src, 1));

        this.fundListM = newItems;

        //数据列表也同步更新
        const newDataItems = [...this.dataList];
        const dataSrc = newDataItems.findIndex(
          (n) => n.fundcode == this.dragging.fundcode
        );
        const dataDst = newDataItems.findIndex(
          (n) => n.fundcode == item.fundcode
        );
        newDataItems.splice(dataDst, 0, ...newDataItems.splice(dataSrc, 1));
        this.dataList = newDataItems;
      } else if (this.dragging && this.dragging.f12 && item.f12) {
        e.dataTransfer.effectAllowed = "move";
        if (item.f12 === this.dragging.f12) {
          return;
        }
        const newIndItems = [...this.seciList];
        const indSrc = newIndItems.findIndex(
          (n) => n.split(".")[1] == this.dragging.f12
        );
        const indDst = newIndItems.findIndex(
          (n) => n.split(".")[1] == item.f12
        );
        newIndItems.splice(indDst, 0, ...newIndItems.splice(indSrc, 1));
        this.seciList = newIndItems;

        const newIndDataItems = [...this.indFundData];
        const indDataSrc = newIndDataItems.findIndex(
          (n) => n.f12 == this.dragging.f12
        );
        const indDataDst = newIndDataItems.findIndex((n) => n.f12 == item.f12);
        newIndDataItems.splice(
          indDataDst,
          0,
          ...newIndDataItems.splice(indDataSrc, 1)
        );
        this.indFundData = newIndDataItems;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
/* ========== 现代化深色主题样式 ========== */

/* 统计卡片区域 */
.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
  padding: 0;
}

.stat-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
  border-radius: 12px;
  padding: 20px 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  border-color: rgba(255, 255, 255, 0.15);
}

.stat-card.gain-positive {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
  border-color: rgba(255, 255, 255, 0.1);
}

.stat-card.gain-negative {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%);
  border-color: rgba(255, 255, 255, 0.1);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  font-weight: 500;
  letter-spacing: 0.5px;
}

.eye-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: none;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  padding: 0;
}

.eye-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  color: rgba(255, 255, 255, 0.8);
  transform: scale(1.05);
}

.eye-btn:active {
  transform: scale(0.95);
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.95);
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.stat-card.gain-positive .stat-value {
  color: #ef4444 !important;
}

.stat-card.gain-negative .stat-value {
  color: #10b981 !important;
}

.trend-icon {
  font-size: 24px;
  display: inline-block;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

.stat-percent {
  font-size: 16px;
  opacity: 0.8;
}

.stat-hidden {
  color: rgba(255, 255, 255, 0.3);
  font-size: 32px;
  letter-spacing: 4px;
}

/* 统计卡片样式 */
.stats-cards {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  padding: 0 4px;
}

.stat-card {
  flex: 1;
  min-height: 80px;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s ease;
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.6);
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.9);
}

.stat-value .trend-icon {
  margin-right: 4px;
  font-size: 20px;
}

.stat-percent {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin-left: 4px;
}

.eye-btn {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.eye-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  color: rgba(255, 255, 255, 0.8);
}

/* 基金名称和代码样式 */
.fund-name-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.fund-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fund-name {
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.4;
}

.fund-code-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.fund-code {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
  font-family: 'Consolas', 'Monaco', monospace;
  letter-spacing: 0.5px;
}

.updated-tag {
  font-size: 10px;
  color: #5b8ff9;
  padding: 1px 6px;
  background: rgba(91, 143, 249, 0.15);
  border-radius: 4px;
  font-weight: 500;
  letter-spacing: 0.3px;
}

/* 表格现代化样式 */
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  overflow: hidden;
}

thead {
  background: rgba(255, 255, 255, 0.05);
}

thead th {
  padding: 14px 16px;
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

tbody tr {
  transition: all 0.2s ease;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

tbody tr:hover {
  background: rgba(91, 143, 249, 0.08);
}

tbody td {
  padding: 14px 16px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
}

.fundName {
  cursor: pointer;
  color: rgba(255, 255, 255, 0.9);
}

.fundName:hover .fund-name {
  color: #5b8ff9;
}

/* 明亮模式适配 */
.container:not(.darkMode) {
  background: #f8fafc;
}

.container:not(.darkMode) .stat-card {
  background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
  border-color: #e5e7eb;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.container:not(.darkMode) .stat-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  border-color: #d1d5db;
}

.container:not(.darkMode) .stat-card.gain-positive {
  background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
  border-color: #e5e7eb;
}

.container:not(.darkMode) .stat-card.gain-negative {
  background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
  border-color: #e5e7eb;
}

.container:not(.darkMode) .stat-label {
  color: #6b7280;
}

.container:not(.darkMode) .stat-value {
  color: #1f2937;
}

.container:not(.darkMode) .stat-card.gain-positive .stat-value {
  color: #ef4444 !important;
}

.container:not(.darkMode) .stat-card.gain-negative .stat-value {
  color: #10b981 !important;
}

.container:not(.darkMode) .fund-name {
  color: #1f2937;
}

.container:not(.darkMode) .fund-code {
  color: #9ca3af;
}

.container:not(.darkMode) .updated-tag {
  color: #5b8ff9;
  background: rgba(91, 143, 249, 0.1);
}

.container:not(.darkMode) table {
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.container:not(.darkMode) thead {
  background: #f9fafb;
}

.container:not(.darkMode) thead th {
  color: #6b7280;
  border-bottom-color: #e5e7eb;
}

.container:not(.darkMode) tbody tr {
  border-bottom-color: #f3f4f6;
}

.container:not(.darkMode) tbody tr:hover {
  background: rgba(91, 143, 249, 0.05);
}

.container:not(.darkMode) tbody td {
  color: #374151;
}

.container:not(.darkMode) .fundName {
  color: #1f2937;
}

.container:not(.darkMode) .fundName:hover .fund-name {
  color: #5b8ff9;
}

.container:not(.darkMode) .eye-btn {
  background: rgba(0, 0, 0, 0.05);
  color: #6b7280;
}

.container:not(.darkMode) .eye-btn:hover {
  background: rgba(0, 0, 0, 0.1);
  color: #1f2937;
}

.container:not(.darkMode) .stat-hidden {
  color: #d1d5db;
}

/* 原有样式保持 */
.container {
  min-height: 100vh;
  overflow-y: auto;
  padding: 10px 7px;
  box-sizing: border-box;
  position: relative;
  font-size: 12px;
  font-family: "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", "微软雅黑", Arial, sans-serif;
  width: 100%;
  display: flex;
  flex-direction: column;
}

/* 电脑端宽度设置 */
@media (min-width: 768px) {
  .container {
    min-width: 400px;
  }
  
  .container.num-width-1 {
    min-width: 420px;
  }
  .container.num-width-2 {
    min-width: 480px;
  }
  .container.num-width-3 {
    min-width: 540px;
  }
  .container.num-width-4 {
    min-width: 610px;
  }
  .container.num-width-5 {
    min-width: 680px;
  }
}

/* 手机端响应式样式 */
@media (max-width: 767px) {
  .container {
    min-width: auto;
    max-width: 100%;
    padding: 8px 4px;
    min-height: auto;
  }
  
  /* 顶部统计卡片自适应 */
  .stats-cards {
    flex-direction: row !important;
    gap: 6px !important;
  }
  
  .stat-card {
    min-height: 70px !important;
    padding: 12px !important;
  }
  
  .stat-label {
    font-size: 11px !important;
  }
  
  .stat-value {
    font-size: 18px !important;
  }
  
  /* 表格自适应 */
  .table-row {
    max-height: calc(100vh - 280px);
    min-height: 300px;
    overflow-y: auto;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    flex: 1;
  }
  
  table {
    font-size: 11px !important;
    table-layout: auto;
    min-width: 100%;
  }
  
  table th, table td {
    padding: 4px 3px !important;
    word-break: break-word;
  }
  
  /* 基金名称列固定宽度 */
  table th:first-child,
  table td:first-child {
    min-width: 100px;
    max-width: 100px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  /* 其他列自适应 */
  table th:not(:first-child),
  table td:not(:first-child) {
    min-width: 60px;
    white-space: nowrap;
  }
  
  /* 按钮自适应 */
  .btn {
    padding: 6px 10px !important;
    font-size: 12px !important;
    margin: 0 2px !important;
  }
  
  .input-row {
    flex-wrap: wrap;
    gap: 6px !important;
  }
  
  /* 搜索框自适应 */
  .input-row .el-select {
    width: 100% !important;
    max-width: 100% !important;
  }
  
  /* 隐藏不必要的列 */
  table th:nth-child(n+6),
  table td:nth-child(n+6) {
    display: none;
  }
  
  /* 保留关键列 */
  table th:nth-child(1),
  table td:nth-child(1),
  table th:nth-child(2),
  table td:nth-child(2),
  table th:nth-child(3),
  table td:nth-child(3),
  table th:nth-child(4),
  table td:nth-child(4),
  table th:nth-child(5),
  table td:nth-child(5) {
    display: table-cell;
  }
}

.refresh {
  position: absolute;
  right: 10px;
  width: 18px;
  bottom: 12px;

  cursor: pointer;
  i {
    color: #409eff;
    font-size: 18px;
    font-weight: bold;
  }
}

.refresh.isRefresh {
  animation: changDeg 1.5s linear 0s infinite;
}

@keyframes changDeg {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(-360deg);
  }
}

.more-height {
  min-height: 450px;
}

.more-width {
  min-width: 785px;
}

.changelog-container {
  min-height: 575px;
  min-width: 550px;
}

.table-more-height {
  min-height: 160px;
}
.table-drag {
  cursor: move;
}

.container {
  &.num-width-1 {
    min-width: 420px;
  }
  &.num-width-2 {
    min-width: 480px;
  }
  &.num-width-3 {
    min-width: 540px;
  }
  &.num-width-4 {
    min-width: 610px;
  }
  &.num-width-5 {
    min-width: 680px;
  }
}

.table-row {
  max-height: none;
  overflow-y: auto;
  flex: 1;
  min-height: 280px;
}

.hasReplace {
  background-color: #409eff;
}

.hasReplace-tip {
  display: inline-block;
  padding: 0 2px;
  margin-right: 2px;
  border-radius: 2px;
  line-height: 12px;
  color: #409eff;
  border: 1px solid #409eff;
}

table {
  margin: 0 auto;
  width: 100%;
  border-collapse: collapse;
  text-align: right;
}
.align-left {
  text-align: left;
}

.center {
  text-align: center;
}

table th {
  padding: 8px 6px;
}

table td {
  padding: 6px 6px 5px;
}

.up {
  color: #f56c6c;
  font-weight: bold;
}

.down {
  color: #4eb61b;
  font-weight: bold;
}

tbody tr:hover {
  background: #f5fafe;
}

.btn {
  display: inline-block;
  line-height: 1;
  cursor: pointer;
  background: #ffffff;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin: 0 6px;
  outline: none;
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);

  &:hover:not(.edit):not(.num) {
    background: #f3f4f6;
    border-color: #d1d5db;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }

  &:active:not(.edit):not(.num) {
    transform: translateY(0);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  }
}

.btn.edit {
  padding: 2px 5px;
  margin: 0;
}

.btn.red {
  color: #f56c6c;
}

.btn.num {
  width: 75px;
  padding: 3px 6px;
}

.btn-up {
  color: #f56c6c;
  border-color: #f56c6c;
  font-weight: bold;
}

.btn-down {
  color: #4eb61b;
  border-color: #4eb61b;
  font-weight: bold;
}

.slt {
  color: #fff;
  background-color: #67c23a;
  border-color: #67c23a;
}

.input-row {
  text-align: center;
  margin-top: 12px;
  padding: 12px 0;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.gear-input-row {
  display: flex;
  justify-content: center;
  align-items: center;
  .slider-title {
    font-size: 14px;
    margin: 0 5px 0 15px;
  }
  .slider {
    display: inline-block;
    width: 20%;
  }
}

.tab-col {
  flex: 1;
  margin: 0 4px;
  text-align: center;
  h5 {
    margin: 4px 0;
    font-size: 12px;
    .dltBtn {
      margin-left: 3px;
    }
  }
  p {
    margin: 4px 0;
  }
  .addSeci {
    margin: 10px auto;
    width: 40px;
    height: 40px;
    cursor: pointer;
    line-height: 40px;
    border: 1px solid #dcdfe6;
    border-radius: 50%;
  }
}
.indFund {
  cursor: pointer;
}

.tab-row:after,
.tab-row:before {
  display: table;
  content: "";
}

.tab-row:after {
  clear: both;
}

.tab-row {
  padding: 6px 0;
  display: flex;
  margin: 0 -3px;
}

.ind-section-gap {
  height: 12px;
  margin: 8px 0;
  border-bottom: 1px solid #e5e7eb;
}

.btn.primary {
  color: #ffffff;
  background: linear-gradient(135deg, #5b8ff9 0%, #3d6ee6 100%);
  border-color: #5b8ff9;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(91, 143, 249, 0.3);

  &:hover {
    background: linear-gradient(135deg, #4a7de8 0%, #2e5fd4 100%);
    border-color: #4a7de8;
    box-shadow: 0 6px 16px rgba(91, 143, 249, 0.4);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 3px 8px rgba(91, 143, 249, 0.3);
  }
}

.tips {
  font-size: 12px;
  margin: 0;
  color: #aaaaaa;
  line-height: 1.4;
  padding: 5px 15px;
}

.fundName {
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
}

.fundName-noclick {
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fundName:hover {
  color: #409eff;
}

.down-arrow {
  display: inline-block;
  position: relative;
  width: 8px;
  height: 0;
}

.down-arrow::after {
  display: inline-block;
  content: " ";
  height: 6px;
  width: 6px;
  border-width: 0 1px 1px 0;
  border-color: #666;
  border-style: solid;
  transform-origin: center;
  transition: all 0.3s;
  position: absolute;
  right: 0;
}
.down-arrow.desc::after {
  transform-origin: center;
  transform: rotate(45deg);
  top: -10px;
}
.down-arrow.asc::after {
  transform-origin: center;
  transform: rotate(-135deg);
  top: -6px;
}

.down-arrow.none {
  display: none;
}

.pointer {
  cursor: pointer;
  user-select: none;
}

//标准字号
.normalFontSize {
  min-width: 450px;
  font-size: 14px;
  &.num-width-1 {
    min-width: 500px;
  }
  &.num-width-2 {
    min-width: 580px;
  }
  &.num-width-3 {
    min-width: 630px;
  }
  &.num-width-4 {
    min-width: 690px;
  }
  &.num-width-5 {
    min-width: 750px;
  }

  .btn,
  .tips {
    font-size: 14px;
  }
  .tab-col {
    h5 {
      font-size: 14px;
    }
  }
}

.detail-container {
  min-height: 450px;
  min-width: 610px;
}

.detailTable {
  th,
  td {
    p {
      margin: 2px 0;
      color: rgba($color: #000000, $alpha: 0.6);
    }
  }
}

//暗黑主题
.container.darkMode {
  .btn {
    background: #1f2937;
    border-color: #374151;
    color: #e5e7eb;

    &:hover:not(.edit):not(.num) {
      background: #374151;
      border-color: #4b5563;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
  }

  .btn.primary {
    background: linear-gradient(135deg, #5b8ff9 0%, #3d6ee6 100%);
    border-color: #5b8ff9;
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(91, 143, 249, 0.4);

    &:hover {
      background: linear-gradient(135deg, #4a7de8 0%, #2e5fd4 100%);
      box-shadow: 0 6px 16px rgba(91, 143, 249, 0.5);
    }
  }

  .input-row {
    border-top-color: #374151;
  }
  
  .ind-section-gap {
    border-bottom-color: #374151;
  }
}

//暗黑主题
.container.darkMode {
  color: rgba(#ffffff, 0.6);
  background-color: #121212;
  .refresh {
    color: rgba(#409eff, 0.6);
  }
  .btn {
    background-color: rgba(#ffffff, 0.16);
    color: rgba(#ffffff, 0.6);
    border: 1px solid rgba(#ffffff, 0.6);
  }
  .primary {
    border: 1px solid rgba(#409eff, 0.6);
    background-color: rgba(#409eff, 0.6);
  }
  ::v-deep .el-input__inner {
    background-color: rgba(#ffffff, 0.16);
    color: rgba(#ffffff, 0.6);
  }
  ::v-deep .el-select__input {
    color: rgba(#ffffff, 0.6);
  }

  ::v-deep tbody tr:hover {
    background-color: rgba(#ffffff, 0.12);
  }

  .slt {
    border: 1px solid rgba(#67c23a, 0.6);
    background-color: rgba(#67c23a, 0.6);
  }

  .btn.red {
    border: 1px solid rgba(#f56c6c, 0.6);
    background-color: rgba(#f56c6c, 0.6);
  }

  .btn-up {
    border: 1px solid rgba(#f56c6c, 0.6);
    background-color: rgba(#f56c6c, 0.6);
  }

  .btn-down {
    border: 1px solid rgba(#4eb61b, 0.6);
    background-color: rgba(#4eb61b, 0.6);
  }

  .tab-col {
    background-color: rgba(#ffffff, 0.09);
    border-radius: 5px;
  }

  table {
    background-color: rgba(#ffffff, 0.12);
    border-radius: 5px;
  }

  ::placeholder {
    color: rgba(#ffffff, 0.38);
  }

  ::v-deep .el-select .el-input.is-focus .el-input__inner {
    border-color: rgba(#409eff, 0.6);
  }

  ::v-deep .el-select .el-tag {
    background-color: rgba(#ffffff, 0.14);
    color: rgba(#ffffff, 0.6);
  }

  ::v-deep .el-select-dropdown {
    background-color: #383838;
    border: 1px solid rgba(#ffffff, 0.38);
    .popper__arrow::after {
      border-bottom-color: #383838;
    }
    .el-scrollbar {
      background-color: rgba(#ffffff, 0.16);
    }
    .el-select-dropdown__item {
      color: rgba(#ffffff, 0.6);
    }

    .el-select-dropdown__item.hover,
    .el-select-dropdown__item:hover {
      background-color: rgba(#ffffff, 0.08);
    }
    .el-select-dropdown__item.selected {
      color: rgba(#409eff, 0.6);
      background-color: rgba(#ffffff, 0.08);
    }
    .el-select-dropdown__item.selected::after {
      color: rgba(#409eff, 0.6);
    }
  }

  ::v-deep .el-switch__label.is-active {
    color: rgba(#409eff, 0.87);
  }
  ::v-deep .el-switch__label {
    color: rgba(#ffffff, 0.6);
  }

  ::v-deep .hasReplace-tip {
    color: rgba(#ffffff, 0.6);
    border: 1px solid rgba(#409eff, 0.6);
    background-color: rgba(#409eff, 0.6);
  }
}

/* 设置弹窗样式 - 深色主题 */
.shadow {
  position: fixed;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(4px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.option-box {
  background: linear-gradient(135deg, #1a2332 0%, #1f2937 100%);
  border-radius: 16px;
  width: 480px;
  max-width: 90vw;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  animation: slideUp 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.option-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.option-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  color: #e5e7eb;
}

.option-title .icon {
  color: #5b8ff9;
}

.close-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: rgba(255, 255, 255, 0.05);
  color: #9ca3af;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #e5e7eb;
}

.option-content {
  padding: 24px;
}

.option-section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #9ca3af;
  margin-bottom: 16px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.option-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  margin-bottom: 8px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.05);
  transition: all 0.2s;
}

.option-item:hover {
  background: rgba(255, 255, 255, 0.06);
  border-color: rgba(91, 143, 249, 0.3);
  transform: translateX(2px);
}

.option-item span {
  font-size: 14px;
  color: #d1d5db;
  font-weight: 500;
}

.option-tips {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 14px 16px;
  background: rgba(91, 143, 249, 0.1);
  border-radius: 10px;
  border: 1px solid rgba(91, 143, 249, 0.2);
  font-size: 12px;
  color: #9ca3af;
  line-height: 1.6;
  margin-top: 20px;
}

.tips-icon {
  flex-shrink: 0;
  margin-top: 2px;
  color: #5b8ff9;
}

/* 明亮模式样式 */
.container:not(.darkMode) .option-box {
  background: linear-gradient(135deg, #ffffff 0%, #f9fafb 100%);
  border: 1px solid #e5e7eb;
}

.container:not(.darkMode) .option-header {
  background: rgba(0, 0, 0, 0.02);
  border-bottom-color: #e5e7eb;
}

.container:not(.darkMode) .option-title {
  color: #1f2937;
}

.container:not(.darkMode) .close-btn {
  background: rgba(0, 0, 0, 0.04);
  color: #6b7280;
}

.container:not(.darkMode) .close-btn:hover {
  background: rgba(0, 0, 0, 0.08);
  color: #1f2937;
}

.container:not(.darkMode) .section-title {
  color: #6b7280;
}

.container:not(.darkMode) .option-item {
  background: #ffffff;
  border-color: #e5e7eb;
}

.container:not(.darkMode) .option-item:hover {
  background: #f9fafb;
  border-color: rgba(91, 143, 249, 0.3);
}

.container:not(.darkMode) .option-item span {
  color: #374151;
}

.container:not(.darkMode) .option-tips {
  background: rgba(91, 143, 249, 0.08);
  border-color: rgba(91, 143, 249, 0.2);
  color: #6b7280;
}
</style>
