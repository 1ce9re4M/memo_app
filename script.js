// ホームページ
const homepage = document.getElementById("home");
const memo_card = document.querySelector(".memo_card");
const toMemoBtn = document.querySelector(".toMemo");
const title_card = document.querySelector(".title_card");
const context_card = document.querySelector(".context_card");

// メモページ
const memopage = document.getElementById("memopage");
const title_box = document.getElementById("title_container");
const titletext = document.getElementById("title_text");
const context = document.getElementsByTagName("textarea");
const saveBtn = document.getElementById("save_btn");
const title = document.getElementById("title");
const result = document.getElementById("result");
const backhomeBtn = document.getElementById("backhome");
const deleteBtn = document.getElementById("delete_btn");

// その他
const savelist = [{"id":0, "title":"テンプレート", "context":"クリック"}];
let listId = 1
let memoid = null;

// ----------------------------------------------------------------------

// homeにsavelistを反映
const memoListarea = document.getElementById("memo_list");
function renderMemos() {
    memoListarea.innerHTML = "";
    savelist.forEach((memo) => {
        const cardBtn = document.createElement("button");
        cardBtn.className = "toMemo";

        const titleEl = document.createElement("h2");
        titleEl.className = "title_card";
        titleEl.textContent = memo.title || "無題";

        const contextEl = document.createElement("p");
        contextEl.className = "context_card";
        const preview = memo.context ?? "";
        contextEl.textContent = preview.length > 7 ? `${preview.slice(0, 7)}...` : preview;

        cardBtn.append(titleEl, contextEl);
        // メモが押された時の処理
        cardBtn.addEventListener("click", () => {
            titletext.value = memo.title;
            context[0].value = memo.context;
            memoid = memo.id ?? null;
            deleteBtn.style.display = "inline-block";
            showPage("memo");
        });

        memoListarea.appendChild(cardBtn);
    });
}

// -------------------- ページ入れ替え ------------------------
function showPage(pageName) {
    if (pageName == "memo") {
        homepage.style.display = "none";
        memopage.style.display = "block";
    } else if (pageName == "home") {
        renderMemos();
        homepage.style.display = "flex";
        memopage.style.display = "none";
    }
}
// クリック時の挙動
toMemoBtn.addEventListener("click", () => {
    memoid = null;
    titletext.value = "";
    context[0].value = "";
    deleteBtn.style.display = "none";
    showPage("memo");
});
backhomeBtn.addEventListener("click", () => {
    showPage("home");
});
// -------------------------------------------------------------

// リストに中身を保存
function savetolist() {
    // const titleValue = titletext ? titletext.value : title.value;
    if (memoid === null) {
        const newMemo = {
            "id": listId, "title": titletext.value, "context": context[0].value
        }
        savelist.push(newMemo);
        console.log(`id:${newMemo.id} で新規保存`);
        listId += 1;
        memoid = newMemo.id;
    } else {
            // 既存メモの更新
            const targetMemo = savelist.find((item) => item.id === memoid);
            if (targetMemo) {
                targetMemo.title = titletext.value;
                targetMemo.context = context[0].value;
                console.log(`id:${targetMemo.id}を更新`);
            }
        }
}

// メモを削除
function deleteMemo() {
    if (!confirm("このメモを削除しますか？")) return;
    if (memoid === null) return;

    const index = savelist.findIndex((item) => item.id === memoid);
    if (index !== -1) {
        const [removed] = savelist.splice(index, 1);
        console.log(`id:${removed.id} を削除`);
    }

    memoid = null;
    titletext.value = "";
    context[0].value = "";
    showPage("home");
}

deleteBtn.addEventListener("click", () => {
    deleteMemo();
});

// 最初はホームページを表示
showPage("home");

saveBtn.addEventListener("click", () => {
    savetolist();
    renderMemos();
});
