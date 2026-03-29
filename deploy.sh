#!/bin/bash
git pull
pnpm install
# 遍历当前目录下的所有子目录
for dir in */; do
    # 检查是否为目录
    if [ -d "$dir" ]; then
        # 获取目录名（去掉末尾的斜杠）
        dirname=$(basename "$dir")
        # 进入子目录并执行构建操作
        (
            cd "$dir" || exit
            pnpm build
            echo "已构建: $dirname"
        )
    fi
done
