import React from 'react';
import styled from '@emotion/styled';

const Menu = styled.div`
  background: #f5f5f580;
  width: 280px;
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const Logo = styled.div`
  display: flex;
  height: 72px;
  align-items: center;
  justify-content: start;
  padding: 0 24px;
  box-sizing: border-box;

  img {
    width: 24px;
    height: 24px;
    display: inline-block;
  }

  span {
    display: inline-block;
    margin: 0 8px;
    font-weight: bold;
    font-size: 16px;
  }
`;

const ConversationsContainer = styled.div`
  /* padding: 0 12px; */
  flex: 1;
  overflow-y: auto;
`;


export const MenuLayout: React.FC = () => {
  // const { chat } = useConfig();

  
  // useEffect(() => {
  //   if (activeKey !== undefined) {
  //     chat.setMessages([]);
  //   }
  // }, [activeKey, chat]);

  return (
    <Menu>
      {/*  Logo */}
      <Logo>
        <span>Shuyun AI UI</span>
      </Logo>
      
      {/* �� 会话管理 */}
      
    </Menu>
  );
};
