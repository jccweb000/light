import { createContext, useContext } from 'react';
export interface ConfigContextProps {
  abortController?: React.RefObject<AbortController>;
}

export const ConfigContext = createContext<ConfigContextProps>({
  abortController: {} as ConfigContextProps['abortController'],
});

export const ConfigProvider = ConfigContext.Provider;

export const useConfig = () => {
  return useContext(ConfigContext);
};
