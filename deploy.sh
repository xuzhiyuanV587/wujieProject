#!/bin/bash
git pull
pnpm install

# 如果提供了参数，则只构建指定目录
if [ $# -gt 0 ]; then
    target_dir="$1"
    if [ -d "$target_dir" ]; then
        (
            cd "$target_dir" || exit
            pnpm build
            echo "已构建: $target_dir"
        )
    else
        echo "错误: 目录 '$target_dir' 不存在"
        exit 1
    fi
else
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
fi
