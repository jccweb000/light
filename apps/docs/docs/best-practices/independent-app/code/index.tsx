import styled from '@emotion/styled';
import React, { useMemo, useRef } from 'react';
import { MenuLayout } from './menu';
import { ConfigContextProps, ConfigProvider } from './context';

const Layout = styled.div`
  width: 100%;
  height: 722px;
  margin-bottom: 16px;
  border-radius: 10px;
  display: flex;
  border: 1px solid #dadde1;
`;

const Independent: React.FC = () => {
  const setting = useMemo(() => {
    const setting = localStorage.getItem('shuyunAiSetting');
    if (setting) {
      return JSON.parse(setting);
    }
    return {};
  }, []);

  const abortController = useRef<AbortController>(null);


  return (
    <ConfigProvider
      value={
        {
          abortController,
        } as ConfigContextProps
      }
    >
      <Layout>
        {/* 自定义按钮样式 */}
        {/* <div>
        <Button
          style={{
            borderRadius: '10.5px',
            padding: '7px',
            width: 28,
            height: 28,
            minWidth: 'unset',
            backgroundColor: '#DDE2EE',
          }}
          startIcon={<MoveUpKuiIcon />}
        ></Button>
      </div> */}
        <MenuLayout />
      </Layout>
    </ConfigProvider>
  );
};

export default Independent;
