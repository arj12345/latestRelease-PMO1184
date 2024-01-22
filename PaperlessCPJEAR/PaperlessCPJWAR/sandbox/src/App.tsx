import React from 'react';
import {OriginThemeProvider} from "@d604/origin-ui";
import ErrorBoundary from './components/providers/ErrorBoundary';
import {Box} from '@mui/material';
import {Provider} from 'react-redux';
import store from './redux/store';
import Navigation from "./components/providers/Navigation";
import {BrowserRouter} from 'react-router-dom';
import UserProvider from "./components/providers/user/UserProvider";

function App() {

    return (
        <div className="App">
            <Provider store={store}>
                    <BrowserRouter>
                        <OriginThemeProvider>
                            <ErrorBoundary>
                                <UserProvider>
                                    <Navigation/>
                                </UserProvider>
                            </ErrorBoundary>
                        </OriginThemeProvider>
                    </BrowserRouter>
            </Provider>
        </div>
    );
}

export default App;
