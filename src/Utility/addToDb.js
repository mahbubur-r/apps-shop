const getInstalledApp = ()=>{
    const installedAppStr = localStorage.getItem('installedApp');
    if (installedAppStr){
        const installedAppData = JSON.parse(installedAppStr);
        return installedAppData;
     }
    else{
        return [];
    }

}

const addToStoreDb = (id) =>{
    const installedAppData = getInstalledApp();
    if(installedAppData.includes(id)){
        alert('Already Installed')
    }
    else{
        installedAppData.push(id);
        console.log(installedAppData);
        const data = JSON.stringify(installedAppData)
        localStorage.setItem('installedApp',data)
    }

}
export {addToStoreDb, getInstalledApp}