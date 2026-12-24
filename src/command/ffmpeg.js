const spawnSync = require("child_process").spawnSync;
const path = require("path");
const fs = require("fs-extra");

const {
  FFMPEG_COMMAND,
  OUTPUT_AVS_IN_CUT,
  OUTPUT_AVS_IN_CUT_LOGO,
} = require("../settings");

exports.exec = (save_dir, save_name, target, ffgioption, ffoption) => {
  const args = ["-y"];
  if (ffgioption) {
    const option_args=ffgioption.split(' ');
    for(let i = 0; i < option_args.length; i++){
      if(option_args[i]){
        args.push(option_args[i]);
      } 
    }
  }
  args.push("-i");
  if (target == "cutcm") {
    args.push(OUTPUT_AVS_IN_CUT);
  }else{
    args.push(OUTPUT_AVS_IN_CUT_LOGO);
  }
  if (ffoption) {
    const option_args=ffoption.split(' ');
    for(let i = 0; i < option_args.length; i++){
      if(option_args[i]){
        args.push(option_args[i]);
      } 
    }
  }
  args.push(path.join(save_dir,`${save_name}.mp4`));
  //console.log(args);
  try {
    const result = spawnSync(FFMPEG_COMMAND, args, { stdio: "inherit" });
    if (result.error) {
      throw result.error;
    }
    if (result.status !== 0) {
      console.error(`ffmpeg failed: code=${result.status}, signal=${result.signal}`);
      // 呼び出し元の後片付け(-r)を実行させるため、ここではexitしない
      process.exitCode = result.status || 1;
    }
  } catch (e) {
    console.error(e);
    process.exit(-1);
  }
};
