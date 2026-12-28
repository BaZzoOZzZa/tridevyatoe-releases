// Each supported stable tag has one public download per platform.
export const featureVersion = '0.25.0';
export const repository = 'BaZzoOZzZa/tridevyatoe-releases';
export const releases = `https://github.com/${repository}/releases`;

export function packages(version) {
  const android = {
    platform: 'Android', launcher: false, name: `tridevyatoe-${version}.apk`,
    howto: { ru: 'Установите APK.', en: 'Install the APK.' },
  };
  if (version === '0.24.0') {
    const linux = `tridevyatoe-${version}-linux`;
    return [
      {
        platform: 'Windows x64', launcher: false, name: `tridevyatoe-${version}-windows-x64.zip`,
        howto: { ru: 'Распакуйте ZIP и запустите Tridevyatoe.exe.', en: 'Unzip the archive and run Tridevyatoe.exe.' },
      },
      {
        platform: 'Linux', launcher: false, name: `${linux}.tar.gz`,
        howto: {
          ru: `Распакуйте архив и запустите Tridevyatoe.x86_64 из папки ${linux}.`,
          en: `Extract the archive and run Tridevyatoe.x86_64 in the ${linux} folder.`,
        },
      },
      android,
    ];
  }
  if (version !== featureVersion) throw new Error('Unsupported stable release');
  const launcher = `zt-launcher-${version}`;
  return [
    {
      platform: 'Windows x64', launcher: true, name: `${launcher}-windows-x64.exe`,
      howto: { ru: 'Запустите скачанный EXE.', en: 'Run the downloaded EXE file.' },
    },
    {
      platform: 'Linux', launcher: true, name: `${launcher}-linux-x86_64.tar.gz`,
      howto: {
        ru: `Распакуйте архив в папку, куда у вас есть доступ на запись. Запустите ./${launcher}/zt-launcher`,
        en: `Extract the archive to a writable folder and run ./${launcher}/zt-launcher`,
      },
    },
    android,
  ];
}
