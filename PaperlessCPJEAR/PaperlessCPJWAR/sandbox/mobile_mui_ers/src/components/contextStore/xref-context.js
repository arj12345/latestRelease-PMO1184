import React from 'react';

export const XREFContext = React.createContext({
    xref: null,
    thisXREF: null,
    userInfo: null,
    dFunction: () => { }, //Dummy function example for help with autocompletion 
})


const XREFContextProvider = ({ xref, propsData, children }) => {

    const [currentXREF, setCurrentXREF] = React.useState(xref)
    // const [userInfo, setUserInfo] = React.useState(propsData.userInfo)

    // function doSomeFunction(test){
    //     setUserInfo("do something")
    // }

    //Functions not just variables can be passed to provider as well.
    const value = {
        xref: currentXREF,
        thisXREF: propsData,
        userInfo: propsData.userInfo,
    }

    return <XREFContext.Provider value={value}>{children}</XREFContext.Provider>
}


export default XREFContextProvider;