import { NavigationContainer } from '@react-navigation/native';

import BottomTabRoutes from './bottom-tab.routes';

export default function Routes() {
    return (
        <NavigationContainer>
            <BottomTabRoutes />
        </NavigationContainer>
    );
}