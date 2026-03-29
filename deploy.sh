#!/bin/bash
git pull
pnpm install
# 遍历当前目录下的所有子目录
for dir in */; do
    # 检查是否为目录
    if [ -d "$dir" ]; then
        # 获取目录名（去掉末尾的斜杠）
        dirname=$(basename "$dir")
        # 打包目录下的所有文件
        pnpm build
        echo "已打包: ${dirname}.tar.gz"
    fi
done
