import { useHotkeys } from 'react-hotkeys-hook';
import { useRouter, usePathname } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@my_redux/hooks';
import { setPageHeaderRx } from '@my_redux/features/HeaderRx/headerSlice';
import { toast } from 'react-toastify';

interface ShortcutConfig {
  keys: string;
  path: string;
}

const shortcuts: ShortcutConfig[] = [
  {
    keys: 'alt+f1',
    path: '/FDS/fds_patient_registration_form',
  },
  {
    keys: 'alt+f2',
    path: '/BMS/bms_billing',
  },
  {
    keys: 'alt+f3',
    path: '/HCS/hcs_patient_admission',
  },
  {
    keys: 'alt+f4',
    path: '/BMS/bms_payment_receipt_cash',
  },
];

export const useGlobalKeyboardShortcuts = () => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const MenuJson = useAppSelector((state) => state.menu.menuData);

  const getPageDetails = (
    path: string
  ): { available: boolean; title: string } => {
    if (!MenuJson || MenuJson.length === 0) {
      return { available: true, title: path };
    }

    for (const jobProfile of MenuJson) {
      if (jobProfile.web_page_list && Array.isArray(jobProfile.web_page_list)) {
        const page = jobProfile.web_page_list.find(
          (p) =>
            p.web_page_url === path || p.web_page_url === path.replace(/^\//, '')
        );
        if (page) {
          return { available: true, title: page.web_page_name };
        }
      }
    }
    return { available: false, title: path };
  };

  const handleNavigation = (config: ShortcutConfig) => {
    const { available, title } = getPageDetails(config.path);

    if (pathname === config.path) {
      toast.info(`${title} page already open`);
      return;
    }

    if (!available) {
      toast.warning('Page not available in menu');
      return;
    }

    dispatch(
      setPageHeaderRx({
        page_title: title,
        loadingState: {
          loading: true,
          message: 'Opening...',
        },
      })
    );
    router.push(config.path);
  };

  shortcuts.forEach((config) => {
    useHotkeys(config.keys, () => handleNavigation(config), {
      preventDefault: true,
      enableOnFormTags: true,
    });
  });
};
