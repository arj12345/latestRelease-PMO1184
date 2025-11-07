import React from 'react';
import { ErrorScreen } from '@d604/origin-ui';

type MyProps = { children: React.ReactNode };
type MyState = { hasError: boolean };

export default class ErrorBoundary extends React.Component <MyProps, MyState>{
  constructor(props:any) {
    super(props);
    this.state = { hasError: false };
  }
  componentDidCatch(error: Error, info: Object) {
    this.setState({ hasError: true });
  }
  //Error boundary is above the theme provider, so we can't use the theme for styles here
  render() {
    if (this.state.hasError) {
      return (
        <ErrorScreen homePath='/' errorCode={500}/>
      )
    }

    return this.props.children;
  }
}
