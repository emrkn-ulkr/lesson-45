const IconButton = (btText, btColor, iClass) => {
    const button = document.createElement('button');
    const i = document.createElement('i');
    const node = document.createTextNode(btText);

    button.classList.add('btn', `btn-${btColor}`);
    i.className = iClass;
    button.appendChild(i);

    button.appendChild(node);
    return button;
};
const btObj = [
    { btnText: 'Aç', btnColor: 'blue', iconClass: 'fa fa-folder-open' },
    { btnText: 'Düzenle', btnColor: 'orange', iconClass: 'fa fa-pen' },
    { btnText: 'Sil', btnColor: 'red', iconClass: 'fa fa-trash' },
];

btObj.forEach((item) => {
    const create = IconButton(item.btnText, item.btnColor, item.iconClass);
    document.getElementById('icon-buttons').appendChild(create);
});