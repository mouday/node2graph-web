<template>
  <div>
    <div class="input-area">
      <el-input
        type="textarea"
        v-model="fileContent"
        cols="500"
        rows="10"
        placeholder="在此处粘贴或输入节点数据..."
      />

      <div class="input-area__actions">
        <div class="input-area__action">
          <span>图片格式</span>
          <el-select v-model="img_format" class="input-area__select">
            <el-option
              v-for="item in img_format_options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>

        <div>
          <span>显示方式</span>
          <el-select v-model="open_type" class="input-area__select">
            <el-option
              v-for="item in open_type_options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>

        <el-button
          class="input-area__button"
          size="large"
          @click="handleSubmitNodeData"
          type="primary"
          >生成图片</el-button
        >
      </div>
    </div>

    <img
      class="output-img"
      v-if="data_img_url"
      :src="data_img_url"
      alt=""
      srcset=""
      width="100%"
      height="100%"
    />
  </div>
</template>

<script>
export const VITE_APP_API = import.meta.env.VITE_APP_API;

export default {
  name: "FileUpload",
  data() {
    return {
      fileContent: "",
      data_img_url: "",
      img_format: "svg",
      img_format_options: [
        {
          label: "svg",
          value: "svg",
        },
        {
          label: "png",
          value: "png",
        },
      ],

      open_type: "current",
      open_type_options: [
        {
          label: "当前页面",
          value: "current",
        },
        {
          label: "新页面",
          value: "newpage",
        },
      ],
    };
  },
  methods: {
    async handleSubmitNodeData() {
      console.log("上传的文件:", this.fileContent);

      const res = await this.$http("/convertNodeToPng", {
        data: this.fileContent,
        img_format: this.img_format,
      });

      let img_url = "";
      if (VITE_APP_API) {
        img_url = VITE_APP_API + res.data.img_url;
      } else {
        img_url = window.location.origin + res.data.img_url;
      }

      if (this.open_type == "newpage") {
        window.open(img_url, "_blank");
      } else {
        this.data_img_url = img_url;
      }
    },
  },
};
</script>

<style scoped>
.input-area {
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  flex-direction: column;
  text-align: center;
  padding: 20px;
}

.input-area__actions {
  margin-top: 20px;
  display: flex;
  align-items: center;
}

.input-area__action {
  display: flex;
  align-items: center;
  margin-right: 20px;
}

.input-area__select {
  width: 200px;
  margin-left: 10px;
}
.input-area__button {
  width: 200px;
  margin-left: 20px;
}

.output-img {
  /* margin-top: 20px; */
}
</style>
