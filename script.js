(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var CROWN={w:66,h:39,d:"31,2,301613;32,2,3e1c18;33,2,3f1c18;34,2,421e1b;19,3,3c3a33;20,3,3a3a37;21,3,3b380a;31,3,5a2922;32,3,5d2b24;33,3,5c2a23;34,3,5b2922;35,3,50231d;45,3,605f0e;46,3,606058;47,3,60605f;48,3,60605d;18,4,d4d481;19,4,fcfdde;20,4,fefdee;21,4,fbfa0c;22,4,7a780a;31,4,5e2a25;32,4,5d2b24;33,4,5d2b24;34,4,5d2b24;35,4,5e2c23;44,4,6b6a09;45,4,fcf80b;46,4,fdfce1;47,4,fefdfa;48,4,fcfcf4;49,4,494948;18,5,fcfa5f;19,5,fbfac6;20,5,fefdeb;21,5,fcfa0f;22,5,7b790b;30,5,2f1412;31,5,5f2a24;32,5,5d2b24;33,5,5d2b24;34,5,5d2b24;35,5,5b2a22;44,5,6c6b0b;45,5,fcf90b;46,5,fefde2;47,5,fffdfc;48,5,fcfcf7;49,5,494848;18,6,fcf71b;19,6,fcfbb1;20,6,fefde2;21,6,fbfa0c;22,6,7a790b;30,6,2f1513;31,6,5e2923;32,6,5b2922;33,6,5b2922;34,6,5b2922;35,6,5c2a21;44,6,6b6909;45,6,fbf50d;46,6,fcfdd7;47,6,fdfef2;48,6,fbfcef;49,6,484846;18,7,fcf809;19,7,fcf80e;20,7,fcf914;21,7,fdfb04;22,7,78780b;31,7,532620;32,7,5b2924;33,7,5a2923;34,7,592821;35,7,441f19;44,7,592c05;45,7,ce6a04;46,7,fbf216;47,7,fcf911;48,7,faf80f;49,7,4a4a13;3,8,a19b18;4,8,bab542;5,8,bab99c;6,8,b9b634;7,8,9a9810;18,8,b8b511;19,8,dbc80a;20,8,ead008;21,8,bab80e;22,8,646216;32,8,41201f;33,8,492526;34,8,391d1d;44,8,4c280c;45,8,9a4f08;46,8,e2c50a;47,8,decc0a;48,8,b8b70f;49,8,3e3f14;59,8,d6d7d7;60,8,dadbd9;61,8,dadad4;62,8,d9d51c;63,8,959315;3,9,d2c80e;4,9,fcf34d;5,9,fdfccb;6,9,fcf938;7,9,cfcc0a;19,9,7e3f05;20,9,c16209;46,9,ab5407;47,9,894208;59,9,fafbfa;60,9,fdfceb;61,9,fcfcd9;62,9,fbf615;63,9,a8a50c;3,10,d5c642;4,10,fded2e;5,10,fcf709;6,10,fcfb04;7,10,cfce08;19,10,7b3c05;20,10,b45a06;32,10,442123;33,10,4f2525;34,10,4c2324;46,10,a04c07;47,10,833f09;59,10,f9faf8;60,10,fafa74;61,10,fbf909;62,10,fdf805;63,10,a6a20b;3,11,8f8442;4,11,bca733;5,11,eec608;6,11,eec809;7,11,c1a10a;19,11,854708;20,11,b95c08;31,11,51241d;32,11,5a2923;33,11,5b2923;34,11,5b2824;35,11,4b221d;44,11,313231;45,11,494745;46,11,b87b13;47,11,97670d;59,11,e6bb9a;60,11,e8bd47;61,11,e5bd09;62,11,948e0c;63,11,666413;4,12,452508;5,12,d66d04;6,12,d46e04;7,12,b15f06;18,12,a09e0d;19,12,d28e08;20,12,c76b06;21,12,faf710;29,12,3e1a16;30,12,592821;31,12,5d2b24;32,12,5e2c25;33,12,5e2b26;34,12,5d2a26;35,12,5c2925;36,12,5a2924;37,12,3e1c18;44,12,717072;45,12,fcfcef;46,12,fcf724;47,12,fdf808;48,12,e0dc0f;59,12,cd6805;60,12,c96503;61,12,ca6a07;5,13,5e3106;6,13,753c13;7,13,7f4118;8,13,6c3508;9,13,361f0e;17,13,3d3d09;18,13,d9d60e;19,13,d38b09;20,13,c26505;21,13,daa50c;22,13,a09c0e;23,13,565611;28,13,2e1713;29,13,53261f;30,13,5c2923;31,13,5c2a24;32,13,5e2c26;33,13,5d2b26;34,13,5c2a25;35,13,5b2925;36,13,5b2925;37,13,4d251f;38,13,2f1412;43,13,989896;44,13,c8c786;45,13,fdf961;46,13,fdf814;47,13,ebd109;48,13,e3d10e;49,13,404008;57,13,4f2d0e;58,13,72390b;59,13,7f3f15;60,13,6c360d;61,13,5a3108;6,14,45201e;7,14,643022;8,14,b95c08;9,14,542906;17,14,66610e;18,14,f1e40c;19,14,cc8009;20,14,c06002;21,14,bd6003;22,14,f5e90e;23,14,8f8911;28,14,532521;29,14,5a2924;30,14,5c2925;31,14,5d2a26;32,14,5e2b27;33,14,5e2b25;34,14,5d2b24;35,14,5a2924;36,14,5a2924;37,14,5b2a25;38,14,4d221f;43,14,f1f0d6;44,14,fbf881;45,14,fef805;46,14,fefa06;47,14,e3b709;48,14,e4be0d;49,14,6e6a0c;57,14,7f4108;58,14,b15d0c;59,14,4f2620;6,15,9b4915;7,15,883f1d;8,15,502421;9,15,924810;10,15,ab580b;16,15,d6d313;17,15,e1c90f;18,15,a65006;19,15,bc5e02;20,15,c36002;21,15,c26102;22,15,b85e03;23,15,d3a00e;24,15,f7f50f;27,15,5a2922;28,15,592922;29,15,5b2a23;30,15,5b2a25;31,15,5c2a25;32,15,5d2a26;33,15,5d2a26;34,15,5d2a26;35,15,5c2b26;36,15,5b2a25;37,15,5b2a25;38,15,592922;39,15,562824;41,15,7f807f;42,15,fdfdf0;43,15,faf516;44,15,fdf808;45,15,fef906;46,15,fdf906;47,15,e2b809;48,15,be5d04;49,15,dfbc0b;50,15,f6f20f;56,15,c36108;57,15,753918;58,15,4f2520;59,15,522823;6,16,92460f;7,16,934512;8,16,502523;9,16,72381b;10,16,814215;11,16,5c2d09;12,16,331e0e;14,16,6d6e12;15,16,6c560c;16,16,be8d0e;17,16,c2880b;18,16,a34f04;19,16,bc5e01;20,16,c36202;21,16,c36103;22,16,be5c02;23,16,c97e09;24,16,d3a00d;25,16,7b766f;26,16,645b5c;27,16,321714;28,16,361915;29,16,5a2925;30,16,5b2a25;31,16,5b2a25;32,16,5d2a26;33,16,5d2a26;34,16,5c2a26;35,16,5a2924;36,16,592924;37,16,5b2a25;38,16,3a1915;39,16,351a17;40,16,3b3a39;41,16,a4a362;42,16,fcfb79;43,16,fdf80c;44,16,fef905;45,16,fef907;46,16,fdf906;47,16,e2b909;48,16,c35e03;49,16,cd890b;50,16,d4a50b;51,16,7c7b0c;52,16,4e4d13;54,16,4d2c10;55,16,64320a;56,16,844114;57,16,602e1e;58,16,4f251f;59,16,884313;60,16,4f270d;6,17,8a430b;7,17,9c4b0c;8,17,522321;9,17,4e2421;10,17,55281e;11,17,b15909;12,17,532a06;14,17,e3df12;15,17,dcad09;16,17,bc5a02;17,17,ac5303;18,17,9b4d02;19,17,b75c02;20,17,c16004;21,17,bd6003;22,17,f1d60c;23,17,d1960b;24,17,b75806;25,17,f7efe1;26,17,b7b8b3;29,17,582924;30,17,5b2a26;31,17,5b2a26;32,17,5b2a25;33,17,5a2924;34,17,5a2924;35,17,5c2822;36,17,5a2922;37,17,592a24;40,17,fafaf5;41,17,faf975;42,17,fdfa06;43,17,fefa05;44,17,fefa06;45,17,fef907;46,17,fdfa06;47,17,e2bb08;48,17,c05f01;49,17,bf5d01;50,17,ba5b02;51,17,fdf70a;52,17,908e0d;54,17,8c450a;55,17,a7560c;56,17,4d2420;57,17,522521;58,17,532519;59,17,b96109;60,17,62340a;7,18,2e1605;8,18,bc5c06;9,18,753818;10,18,4b2221;11,18,46241f;12,18,7c3e15;13,18,ad5308;14,18,b86205;15,18,bb6104;16,18,bd5c04;17,18,773b0d;18,18,68360f;19,18,84410d;20,18,b75b04;21,18,bb5e04;22,18,fbf208;23,18,d9a50c;24,18,ba5a04;25,18,f8ed2a;26,18,f2ef39;27,18,d4d380;28,18,bcbcba;30,18,301713;31,18,572823;32,18,582824;33,18,592a24;34,18,592923;35,18,572723;36,18,2f1513;38,18,bfbebb;39,18,d9d9d4;40,18,fdfef7;41,18,fbfa76;42,18,fdfa06;43,18,fefa04;44,18,fffb06;45,18,fdfa09;46,18,a3a213;47,18,8e7812;48,18,81430f;49,18,af5806;50,18,bb5c02;51,18,b86104;52,18,b15c06;53,18,a85507;54,18,522c1a;55,18,40231e;56,18,4c2321;57,18,974b10;58,18,b35b0b;8,19,ba5a06;9,19,7b3c16;10,19,4e2523;11,19,3e2023;12,19,7b3e17;13,19,b75a08;14,19,be5b04;15,19,bd5b02;16,19,bc5f09;19,19,4d2321;20,19,a9530a;21,19,b85c03;22,19,fbf508;23,19,d8a40b;24,19,b95b02;25,19,f3e30e;26,19,f9f219;27,19,fcfc8d;28,19,e3e3c9;30,19,301b19;31,19,542622;32,19,572723;33,19,572822;34,19,582923;35,19,562820;36,19,341e1b;38,19,e5e5df;39,19,fefef5;40,19,fefef6;41,19,fcfb77;42,19,fdfa06;43,19,fffb04;44,19,fffb05;45,19,fbf90b;49,19,8f4910;50,19,be5d02;51,19,b95901;52,19,b45704;53,19,b15a09;54,19,542b1a;55,19,4d291e;56,19,4b2322;57,19,994c0c;58,19,b55b08;8,20,5f2c05;9,20,8b4013;10,20,4f2523;14,20,bd5c07;15,20,6b3714;16,20,3d2118;17,20,81080d;18,20,8f1114;19,20,870c0b;20,20,6f2a1a;21,20,a4500b;22,20,fcf508;23,20,dba60b;24,20,bf5e01;25,20,bc5c02;26,20,d49e08;27,20,fef809;28,20,faf51e;29,20,fafced;30,20,858481;32,20,4e2220;33,20,582823;34,20,48201c;36,20,8e8d8b;37,20,fdfdf5;38,20,fefef6;39,20,fefef6;40,20,fefef6;41,20,fcfb76;42,20,fdfa05;43,20,fefb06;44,20,b0af0e;45,20,424017;46,20,690b0b;47,20,801114;48,20,7a050b;49,20,47170f;50,20,391f11;51,20,c16006;52,20,773e13;54,20,964c12;55,20,974c12;56,20,442221;57,20,311f1f;58,20,321d13;8,21,551e05;9,21,873012;10,21,432123;14,21,814414;15,21,3b241e;17,21,a21e1f;18,21,d27f7c;19,21,ac2121;20,21,672222;21,21,864214;22,21,faf508;23,21,dcad0b;24,21,c67105;25,21,bf5f02;26,21,d59e07;27,21,fef904;28,21,fcf813;29,21,fbfa9f;30,21,9b9a65;31,21,33321a;32,21,42201e;33,21,431d1a;34,21,3f221f;35,21,3b3b39;36,21,a8a8a4;37,21,fefef5;38,21,fefef6;39,21,fefef6;40,21,fefef6;41,21,fbfa75;42,21,fdfa05;43,21,fdfa04;44,21,969412;46,21,880a0c;47,21,d5807b;48,21,a82f30;49,21,35141b;51,21,9f4f0f;52,21,66351a;53,21,3f2321;54,21,9a4d0e;55,21,8c4612;56,21,3b1d23;57,21,2e0c1c;8,22,520302;9,22,8d060c;17,22,ba3434;18,22,fcfaf7;19,22,fbc9bd;20,22,7e2a2b;21,22,4d251d;22,22,f6f00c;23,22,fdf504;24,22,fbf00a;25,22,bc6102;26,22,d59f08;27,22,fefa03;28,22,fefa03;29,22,fef906;30,22,fcf93c;31,22,f8f776;34,22,333133;35,22,fbfaf6;36,22,fdfdf6;37,22,fefef6;38,22,fefef6;39,22,fefef6;40,22,fefef6;41,22,fcfa75;42,22,fdfa06;43,22,fdf906;44,22,919114;46,22,9f1518;47,22,f8d8d4;48,22,fbfafa;49,22,48484b;51,22,372126;52,22,3c2128;53,22,a34f0d;54,22,994710;55,22,6b3618;57,22,a80404;58,22,530304;8,23,570c0d;9,23,ba3f3e;10,23,353344;17,23,b32827;18,23,faecea;19,23,fbedea;20,23,833637;21,23,4e271d;22,23,f8f40d;23,23,fefa05;24,23,fcf607;25,23,be6003;26,23,d49f08;27,23,fffb05;28,23,fffb06;29,23,fefa04;30,23,fcfa18;31,23,faf92c;32,23,9f9e12;33,23,969510;34,23,aba936;35,23,fdfcf5;36,23,fefef6;37,23,fefef6;38,23,fefef6;39,23,fcfbb9;40,23,fdfa64;41,23,fbf830;42,23,fef906;43,23,fdf90a;44,23,908d16;46,23,a00c0e;47,23,d58c8b;48,23,fcfbf8;49,23,494949;51,23,322027;52,23,3a2328;53,23,904610;54,23,7f3b1a;55,23,5d2e22;57,23,cf9191;58,23,624544;8,24,601212;9,24,d95d5b;10,24,5b5a67;11,24,211e2e;17,24,ac1b1a;18,24,f9dedb;19,24,fdfaf8;20,24,853b3d;21,24,462318;22,24,f7f20c;23,24,fefa05;24,24,fdf607;25,24,bc5e02;26,24,d59f07;27,24,fffb06;28,24,fffb06;29,24,fefa05;30,24,fdfa06;31,24,fdfa06;32,24,fefa0a;33,24,fef911;34,24,fcf735;35,24,fefef5;36,24,fefef6;37,24,fefef6;38,24,fefef7;39,24,fdf994;40,24,fef908;41,24,fef906;42,24,fef906;43,24,faed11;44,24,8d851b;46,24,970406;47,24,c15a5a;48,24,fdf9f8;49,24,484748;52,24,362027;53,24,8c4417;54,24,70351c;55,24,462324;56,24,29202e;57,24,f8faf9;58,24,757576;8,25,590606;9,25,cb4747;10,25,fafafb;11,25,5b5963;17,25,b00a0a;18,25,e04d53;19,25,dc454a;20,25,712321;21,25,482419;22,25,f8f30c;23,25,fefa06;24,25,fdf608;25,25,bb5d03;26,25,d39e07;27,25,fffb06;28,25,fffb06;29,25,fffb06;30,25,fef907;31,25,fef907;32,25,fef907;33,25,fef907;34,25,fcf933;35,25,fefef5;36,25,fefef6;37,25,fefef6;38,25,fefef7;39,25,fcf991;40,25,fefa04;41,25,fefa05;42,25,fff90a;43,25,d17506;44,25,7a4311;46,25,930307;47,25,ad1c1b;48,25,da4a4b;49,25,461a1a;51,25,2e1e26;52,25,3c2127;53,25,4d2523;55,25,551e2d;56,25,d5484b;57,25,fcfbfa;58,25,757575;8,26,530404;9,26,c33836;10,26,efbfc0;11,26,564750;17,26,b00809;18,26,da3a3e;19,26,d12a2c;20,26,702321;21,26,592b1a;22,26,f8f30a;23,26,fefa04;24,26,fdf609;25,26,bb5c02;26,26,d39d07;27,26,fffb04;28,26,fefb05;29,26,fefb06;30,26,fffa08;31,26,fef907;32,26,fefa06;33,26,fefa06;34,26,fcfa34;35,26,fefdf6;36,26,fefdf7;37,26,fefdf7;38,26,fdfef8;39,26,fdf992;40,26,fefa06;41,26,fefb07;42,26,fdf90a;43,26,d57506;44,26,7c4412;46,26,900406;47,26,ac1112;48,26,c42d2f;49,26,3e1011;51,26,2f1f27;52,26,3a2025;53,26,492423;55,26,572230;56,26,db4f50;57,26,edb7b7;58,26,6f5656;8,27,510203;9,27,bc1a1b;10,27,e04e4f;11,27,512532;17,27,af0305;18,27,c31114;19,27,b40304;20,27,6e231b;21,27,8c4111;22,27,fbf50a;23,27,fffb05;24,27,fcf608;25,27,bb5d03;26,27,d39d08;27,27,fffb04;28,27,fffb05;29,27,fefc07;30,27,fffa08;31,27,fffa08;32,27,fffb06;33,27,fefb06;34,27,fcf933;35,27,fefdf7;36,27,fefdf8;37,27,fefdf8;38,27,fdfef9;39,27,fcf993;40,27,fefa07;41,27,fdfa08;42,27,fcf90a;43,27,d77605;44,27,804614;46,27,910306;47,27,9a0101;48,27,910102;49,27,34050a;51,27,2f1e28;52,27,3a2126;53,27,4c2525;55,27,541e2b;56,27,db4345;57,27,d84141;58,27,6b2323;8,28,500405;9,28,b10a09;10,28,b71618;11,28,341828;15,28,2f1b23;16,28,3c1d20;17,28,3e0c19;18,28,4f141a;19,28,721e1c;20,28,a14a10;21,28,b55c08;22,28,fcf509;23,28,fefa05;24,28,fcf707;25,28,be5e02;26,28,c06b06;27,28,c88008;28,28,f2e70b;29,28,fdfb06;30,28,fdfb08;31,28,fdfb08;32,28,fefa06;33,28,fdfa23;34,28,fbfa4c;35,28,fefdf7;36,28,fefdf8;37,28,fefdf8;38,28,fefdf7;39,28,fdf991;40,28,fefa06;41,28,fefb08;42,28,fdf90a;43,28,d27306;44,28,b85e09;45,28,964c0f;46,28,3f1318;47,28,340c1a;48,28,350d18;49,28,3a181c;50,28,371b1d;52,28,34202a;53,28,4e2624;55,28,541422;56,28,c92628;57,28,af1c1d;58,28,510e0d;9,29,650404;10,29,8e0205;11,29,3d1d1d;15,29,351c22;16,29,4c2422;18,29,40221b;19,29,69311d;20,29,af5609;21,29,bb5f04;22,29,efd70b;23,29,f5e908;24,29,fbf707;25,29,c67706;26,29,c16906;27,29,bc5904;28,29,efe00b;29,29,fdfb07;30,29,fdfb08;31,29,fdfb08;32,29,fffa06;33,29,fdf92a;34,29,fcf95c;35,29,fefdf8;36,29,fefdf8;37,29,fefdf8;38,29,fefdf7;39,29,fcf891;40,29,fffa06;41,29,fefb08;42,29,fdf90b;43,29,cd6d05;44,29,c76203;45,29,c06106;46,29,432218;49,29,3a1e1f;50,29,492423;52,29,2e1c27;53,29,4b2422;54,29,382023;55,29,5d181a;56,29,bf1011;57,29,680a0b;11,30,b75909;12,30,884014;13,30,512625;15,30,3c2125;16,30,532621;17,30,602f1d;18,30,c46204;19,30,bf5e02;20,30,bb5c03;21,30,be5e04;22,30,be5d05;23,30,d5a00a;24,30,fcfa05;25,30,fcf906;26,30,daaf0a;27,30,ba5804;28,30,f0e10c;29,30,fdfb08;30,30,fdfb08;31,30,fdfb07;32,30,fef907;33,30,fdfa26;34,30,fdfa59;35,30,fefdf7;36,30,fefdf8;37,30,fefdf8;38,30,fdfef7;39,30,fdfa91;40,30,fffa05;41,30,fffb07;42,30,fef80a;43,30,c86905;44,30,c46102;45,30,bf6003;46,30,bd6003;47,30,93480d;48,30,492222;49,30,4a2521;50,30,492524;52,30,2e1c24;53,30,4d2621;54,30,ab5709;55,30,8c430b;56,30,5d0505;11,31,b85b07;12,31,8c4415;13,31,532625;16,31,3d2225;17,31,552820;18,31,6f371a;19,31,a1510a;20,31,bd5f03;21,31,bd5e01;22,31,bd5d01;23,31,d4a208;24,31,fffb04;25,31,fdfb04;26,31,deb109;27,31,bb5a03;28,31,f0e10b;29,31,fffb06;30,31,fdfb06;31,31,fdfb06;32,31,fffa08;33,31,fefa14;34,31,fcf942;35,31,fefdf7;36,31,fefdf7;37,31,fefdf8;38,31,fdfef8;39,31,fcf991;40,31,fefa04;41,31,fffb07;42,31,fdf80a;43,31,c46705;44,31,c16103;45,31,c26102;46,31,bf6001;47,31,994d0e;48,31,4a2421;49,31,301e25;51,31,412124;52,31,442120;53,31,4c2520;54,31,ab5509;55,31,884508;11,32,bc5e08;12,32,864214;13,32,4d2523;16,32,311b22;17,32,4d2420;18,32,4e2522;19,32,8c4413;20,32,ab5507;21,32,bd5e02;22,32,bd5e03;23,32,d4a309;24,32,fefb04;25,32,fefb04;26,32,dfb209;27,32,bd5c04;28,32,efe10b;29,32,fffb06;30,32,fdfb07;31,32,fdfb06;32,32,fefa07;33,32,fdf908;34,32,fcf834;35,32,fefdf7;36,32,fefdf8;37,32,fdfdf4;38,32,fafcab;39,32,fbf861;40,32,fdfb05;41,32,f3e308;42,32,e5c60c;43,32,c06203;44,32,c06002;45,32,c16002;46,32,a6530b;47,32,824114;48,32,452221;51,32,4a2421;52,32,4c2420;53,32,4e2621;54,32,ac5509;55,32,864407;11,33,b85c08;12,33,8a4514;13,33,4f2523;16,33,351c25;17,33,4f241e;18,33,4e241e;19,33,5d2a1d;20,33,8b4313;21,33,c15f03;22,33,bd5c05;23,33,d5a10a;24,33,fdfb05;25,33,fdfb05;26,33,e0b109;27,33,c45c04;28,33,efdf0c;29,33,fdfa05;30,33,fcfb06;31,33,fcfa08;32,33,fdf906;33,33,fcf908;34,33,fcf836;35,33,fcfef5;36,33,fbfdf5;37,33,fdfce1;38,33,f9f60b;39,33,fdf905;40,33,fcf906;41,33,ddac0a;42,33,bf5d03;43,33,c05d02;44,33,c15f04;45,33,c06205;46,33,5b2d1d;47,33,472221;48,33,3e2225;51,33,4e2421;52,33,4e231f;53,33,502520;54,33,b0570b;55,33,8a460b;23,34,2f251a;24,34,33311e;25,34,31301e;26,34,402a19;27,34,572b1c;28,34,573a1e;29,34,5c3f1e;30,34,8a5515;31,34,bf6e06;32,34,c47107;33,34,c37107;34,34,be6c0f;35,34,c06f2e;36,34,bb6c2e;37,34,b4692e;38,34,6e4519;39,34,6b4319;40,34,603e17;41,34,442c1a;43,34,2e1b1b;44,34,2f1d1d;45,34,2f1d1e;11,35,47250a;12,35,361f19;21,35,402210;22,35,482618;23,35,493836;24,35,515059;25,35,53515e;26,35,5c403b;27,35,693417;28,35,693318;29,35,6b3318;30,35,9c5a12;31,35,cf8709;32,35,ca8308;33,35,c7830c;34,35,cb8547;35,35,d1884e;36,35,c7804c;37,35,b2713b;38,35,7f5916;39,35,815b17;40,35,7a5817;41,35,5f4018;42,35,492816;43,35,3d1f18;44,35,43231a;45,35,4a281b;54,35,43250f;55,35,472609;10,36,2f1907;11,36,c36203;12,36,864213;13,36,4f251f;14,36,4e231d;15,36,361d25;19,36,381d1f;20,36,6f3418;21,36,be5b02;22,36,b85902;23,36,d1a07f;24,36,fefdf8;25,36,fdfdf7;26,36,daad89;27,36,be5f02;28,36,c36203;29,36,bf5e03;30,36,d3a10b;31,36,fdfa04;32,36,fefb05;33,36,fcfb0d;34,36,fdfee3;35,36,fefffa;36,36,fefefa;37,36,fcfbba;38,36,fdf906;39,36,fdfa05;40,36,fcfa04;41,36,e5b307;42,36,e07104;43,36,a04706;44,36,aa4f06;45,36,bb5d04;46,36,582b1c;47,36,3b1f25;51,36,532823;52,36,512721;53,36,522722;54,36,b25809;55,36,c76406;11,37,3d2109;21,37,351a07;22,37,361c07;23,37,3d2f26;24,37,454445;25,37,464545;26,37,3e3129;27,37,371d07;28,37,391e07;29,37,381d08;30,37,3e300c;31,37,45460d;32,37,46450c;33,37,47460f;34,37,464641;35,37,474746;36,37,464747;37,37,474738;38,37,46440d;39,37,46460d;40,37,45460d;41,37,3e320b;42,37,3e2209;43,37,2f1707;44,37,351b08;45,37,361c07;54,37,361c09;55,37,3b1f08"},CS=2/66;
document.querySelectorAll('.cl').forEach(function(i){i.src=new URL('assets/logo-full.png',document.baseURI).href});
// Crown outline (x right, y down), built into 3D pixel particles
var path=[[-.8,.6],[-.9,-.5],[-.45,.05],[0,-.8],[.45,.05],[.9,-.5],[.8,.6],[-.8,.6]];
var extra=[[[-.8,.35],[.8,.35]],[[-.8,.6],[.8,.6]]];
var CR=.55;
function curve(x,y,dz){return [x,y,dz,0,1]}
function targets(){var T=[];CROWN.d.split(';').forEach(function(s){var a=s.split(','),x=a[0]*2/66-1,y=a[1]*2/66-39/66;[-.08,0,.08].forEach(function(z){var sg=z<0?-1:1,edge=Math.abs(z)<.1,c=curve(x,y,z);T.push([c[0],c[1],c[2],'#'+a[2],Math.abs(z),edge?(x>0?.8:-.8):0,edge?0:sg])})});return T}
function crown(cv,dur,onDone,o){
  o=o||{};
  var ctx=cv.getContext('2d'),dpr=Math.max(o.dpr||0,Math.min(devicePixelRatio||1,2)),W,H,alive=true;
  var LG=(document.querySelector('.lg img')||{}).src||'';
  function fail(err){alive=false;try{console.error('crown',err)}catch(e){}if(LG)cv.style.background='url('+LG+') center/55% no-repeat'}
  if(!ctx){fail('no canvas');return function(){}}
  var P=targets().map(function(t){return{t:t,c:t[3],s:[(Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6],d:Math.random()*.35}});
  var prog=reduce?1:0,ang=0,tx=0,ty=0,mx=0,my=0,last=performance.now(),done=false;
  function size(){var r=cv.getBoundingClientRect();W=cv.width=r.width*dpr;H=cv.height=r.height*dpr}
  size();addEventListener('resize',size);
  function mv(e){var r=cv.getBoundingClientRect();if(!r.width||!r.height)return;mx=Math.max(-1,Math.min(1,((e.clientX-r.left)/r.width-.5)*2));my=Math.max(-1,Math.min(1,((e.clientY-r.top)/r.height-.5)*2))}
  addEventListener('pointermove',mv);
  function frame(now){try{frame0(now)}catch(err){fail(err)}}
  function frame0(now){
    if(!alive)return;
    if(!cv.clientWidth||!cv.clientHeight){last=now;requestAnimationFrame(frame);return}
    var sk=cv.clientWidth+'x'+cv.clientHeight;if(cv._w!==sk){cv._w=sk;size()}
    var dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
    if(prog<1)prog=Math.min(1,prog+dt/dur);
    if(prog>=1&&!done){done=true;onDone&&onDone()}
    ang+=reduce?0:dt*.7;tx+=(mx*.5-tx)*.05;ty+=(my*.3-ty)*.05;
    ctx.clearRect(0,0,W,H);
    var sc=Math.min(W,H)*.4*(o.k||1),ca=Math.cos(ang+tx),sa=Math.sin(ang+tx),cb=Math.cos(ty),sb=Math.sin(ty);
    var bob=Math.sin(now/900)*.03;
    ctx.globalCompositeOperation='source-over';
    for(var i=0;i<P.length;i++){
      var p=P[i],k=Math.max(0,Math.min(1,(prog-p.d)/(1-p.d)));k=1-Math.pow(1-k,3);
      var x=p.s[0]+(p.t[0]-p.s[0])*k,y=p.s[1]+(p.t[1]-p.s[1])*k,z=p.s[2]+(p.t[2]-p.s[2])*k;
      var X=x*ca+z*sa,Z=-x*sa+z*ca,Y=y*cb-Z*sb;Z=y*sb+Z*cb;
      var f=2.8/(2.8-Z),px=W/2+X*sc*f,py=H/2+(Y+bob)*sc*f;
      var sz=Math.max(1.5,CS*sc*f*1.15);
      ctx.globalAlpha=.3+.7*k;ctx.fillStyle=p.c;
      ctx.fillRect(px,py,sz,sz);
    }
    ctx.globalAlpha=1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return function(){alive=false;removeEventListener('resize',size);removeEventListener('pointermove',mv)};
}
window.pcCrown=crown;
// Hero crown
crown(document.getElementById('heroCv'),2.5);
// Intro
var intro=document.getElementById('intro'),stop,seen=false;
try{seen=sessionStorage.getItem('pcIntro')==='1'}catch(e){}
function end(){
  try{sessionStorage.setItem('pcIntro','1')}catch(e){}
  intro.style.opacity=0;setTimeout(function(){intro.remove();stop&&stop()},1000);
}
if(seen||reduce){intro.remove()}
else{
  stop=crown(document.getElementById('introCv'),4.5,function(){
    document.getElementById('introT').style.opacity=1;setTimeout(end,2600);
  },{k:.68});
  document.getElementById('skip').onclick=end;
}
// Ambient gold dust and softly pulsing four-point stars
(function(){var c=document.getElementById('dust'),x=c&&c.getContext('2d'),w,h,d=[],stars=[];
if(!c||!x)return;
function s(){w=c.width=innerWidth;h=c.height=innerHeight} s(); addEventListener('resize',s);
for(var i=0;i<70;i++)d.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+.6,v:Math.random()*.3+.1,a:Math.random()*6});
for(var j=0;j<20;j++)stars.push({x:.07+((j*37)%86)/100,y:.08+((j*23)%74)/100,r:1.8+(j%3)*.65,a:j*.71,v:.018+(j%4)*.008});
function t(){x.clearRect(0,0,w,h);d.forEach(function(p){p.y-=p.v;p.a+=.02;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}x.fillStyle='rgba(245,212,119,'+(.15+.35*Math.abs(Math.sin(p.a)))+')';x.fillRect(p.x,p.y,p.r*1.5,p.r*1.5)});stars.forEach(function(p){p.a+=p.v;var pulse=.12+.88*Math.pow((Math.sin(p.a)+1)/2,1.8),r=p.r;x.save();x.translate(p.x*w,p.y*h);x.globalAlpha=pulse;x.shadowColor='#ffd36c';x.shadowBlur=24*pulse;x.fillStyle='#ffe7a6';x.beginPath();x.moveTo(0,-r*4.5);x.quadraticCurveTo(r*.35,-r*.35,r*4.5,0);x.quadraticCurveTo(r*.35,r*.35,0,r*4.5);x.quadraticCurveTo(-r*.35,r*.35,-r*4.5,0);x.quadraticCurveTo(-r*.35,-r*.35,0,-r*4.5);x.fill();x.beginPath();x.arc(0,0,r*.62,0,Math.PI*2);x.fill();x.restore()});requestAnimationFrame(t)}
if(!reduce)t()})();
// Scroll progress, cursor glow, back to top, scroll cue
(function(){
 var sp=document.createElement('div');sp.id='sp';document.body.appendChild(sp);
 var bt=document.createElement('button');bt.id='bt';bt.setAttribute('aria-label','Back to top');bt.innerHTML='&uarr;';
 bt.onclick=function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})};document.body.appendChild(bt);
 function sc(){var h=document.documentElement.scrollHeight-innerHeight;sp.style.width=(h>0?scrollY/h*100:0)+'%';bt.classList.toggle('show',scrollY>600)}
 addEventListener('scroll',sc,{passive:true});sc();
 if(matchMedia('(pointer:fine)').matches&&!reduce){var cg=document.createElement('div');cg.id='cg';document.body.appendChild(cg);
  addEventListener('pointermove',function(e){cg.style.transform='translate('+(e.clientX-200)+'px,'+(e.clientY-200)+'px)'})}
 var hs=document.querySelector('.hero');
 if(hs){var a=document.createElement('a');a.className='sd';a.href='#projects';a.setAttribute('aria-label','Scroll down');a.innerHTML='<span></span>';hs.appendChild(a)}
})();
// Card spotlight
document.querySelectorAll('.card').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})});
document.addEventListener('click',function(e){var b=e.target.closest('#about .btns a');if(!b||document.body.classList.contains('ed'))return;e.preventDefault();var m=document.getElementById('innovation'),o=m.classList.toggle('open');b.classList.toggle('on',o);b.setAttribute('aria-expanded',o);if(o)setTimeout(function(){m.scrollIntoView({behavior:'smooth',block:'nearest'})},350)});
// Routing, mobile menu, careers form, merchandise store
(function(){
var $=function(i){return document.getElementById(i)},LOGO=(document.querySelector('.lg img')||{}).src||'';
var INST={};function ens(id){if(!INST[id]&&window.pcCrown&&$(id))INST[id]=pcCrown($(id),2.5)}
var VW={'about-us':'about','merch':'merch'},SP=['contact','careers','services','projects'];
function setAct(k){document.querySelectorAll('#nl a').forEach(function(a){a.classList.toggle('act',a.dataset.k===k)})}
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function money(n){return '\u20B9'+n.toLocaleString('en-IN')}
var CART=load('pcCart',[]),WISH=load('pcWish',[]),Q='',CAT='All',WO=false,CO=false,SEL={};
var API_BASE='https://pixel-crown-studios-admin.vercel.app',CHECKOUT_TOKEN='',PLACING=false,PAYMENT_INSTANCE=null;
var API_SLUG={ 'tee-over':'tee-oversized',jacket:'zip-jacket',tote:'tote-bag',case:'phone-case',mug:'coffee-mug',deskmat:'gaming-desk-mat' };
var SHOP_PRODUCTS=null,RAZORPAY_SCRIPT=null,PAYMENT_VERIFYING=false;
var COL={Black:'#151515',White:'#ececec',Gold:'#2a210c'};
var PR=[['tee-black','Essential Black T-Shirt','Apparel',1499,'Premium heavyweight fabric with a small embroidered gold Pixel Crown logo on the chest. Minimal and sophisticated.',['Black'],1,'tee'],
['tee-white','Essential White T-Shirt','Apparel',1499,'White studio tee with a small chest crown, sleeve branding and a bold Pixel Crown graphic on the back.',['White'],1,'tee'],
['tee-over','Premium Hoodie','Apparel',1999,'A premium heavyweight hoodie featuring the Pixel Crown design on the chest and back.',['Black'],1,'hoodie'],
['hoodie','Premium Hoodie (White)','Apparel',1999,'A white premium hoodie featuring the Pixel Crown design on the chest and back.',['White'],1,'hoodie'],
['jacket','Zip-up Jacket','Apparel',3999,'A zip-up jacket with understated Pixel Crown branding.',['Black'],1,'hoodie'],
['cap','Pixel Crown Cap','Accessories',899,'A cap with the Pixel Crown logo.',['Black','White'],0,'box'],
['tote','Tote Bag','Accessories',799,'A Pixel Crown tote bag available in black and white.',['Black','White'],0,'box'],
['case','Phone Case','Accessories',699,'A phone case with the Pixel Crown logo. Choose your model.',['Black'],0,'box',['iPhone 13','iPhone 14','iPhone 15','iPhone 16']],
['stickers','Stickers','Accessories',199,'A Pixel Crown sticker set.',['Black'],0,'box'],
['pins','Collectible Pins','Accessories',349,'Collectible Pixel Crown pins.',['Gold'],0,'box'],
['mug','Coffee Mug','Studio Essentials',699,'A Pixel Crown coffee mug available in black and white.',['Black','White'],0,'box'],
['notebook','Notebook','Studio Essentials',599,'A Pixel Crown notebook available in black and white.',['Black','White'],0,'box'],
['deskmat','Gaming Desk Mat','Studio Essentials',1799,'A Pixel Crown gaming desk mat.',['Black'],0,'box'],
['mousepad','Mousepad','Studio Essentials',799,'A Pixel Crown mousepad.',['Black'],0,'box']
].map(function(a){return{id:a[0],n:a[1],c:a[2],p:a[3],d:a[4],col:a[5],sz:a[6],sh:a[7],mod:a[8]||null}});
function byId(id){return PR.filter(function(p){return p.id===id})[0]}
// product renderings (illustrative; replace with studio photography)
var CL={Black:['#2c2c2c','#161616','#080808'],White:['#ffffff','#ececec','#c4c4c4'],Gold:['#4a3a14','#2a210c','#14100a']};
function lgo(c,x,y,w){return '<image href="'+LOGO+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w*.6)+'" style="'+(c==='White'?'filter:brightness(0)':'filter:drop-shadow(0 0 1.2px rgba(245,212,119,.8))')+'"/>'}
function art(p,c,back){
  if(p.id==='tee-white')return '<img class="tee-photo" src="assets/essential-white-tshirt-user.jpeg" alt="Essential White T-Shirt, front and back">';
  if(p.id==='tee-black')return '<img class="tee-photo" src="assets/essential-black-tshirt-user.jpeg" alt="Essential Black T-Shirt, front and back">';
  if(p.id==='notebook')return '<img class="tee-photo" src="assets/notebook-'+(c==='White'?'white':'black')+'-user.jpeg" alt="Pixel Crown '+(c==='White'?'white':'black')+' notebook">';
  if(p.id==='pins')return '<img class="tee-photo" src="assets/collectible-pins-user.jpeg" alt="Pixel Crown collectible pins collection">';
  if(p.id==='hoodie')return '<img class="tee-photo" src="assets/premium-hoodie-white.jpeg" alt="Premium Hoodie in white, front and back">';
  if(p.id==='tee-over')return '<img class="tee-photo" src="assets/premium-hoodie-black.jpeg" alt="Premium Hoodie in black, front and back">';
  if(p.id==='jacket')return '<img class="tee-photo" src="assets/zip-up-jacket.jpg" alt="Zip-up Jacket, front and back">';
  if(p.id==='cap')return '<img class="tee-photo" src="assets/pixel-crown-cap-'+(c==='White'?'white':'black')+'.jpg" alt="Pixel Crown '+c.toLowerCase()+' cap, front and back">';
  if(p.id==='tote')return '<img class="tee-photo" src="assets/pixel-crown-tote-'+(c==='White'?'white':'black')+'.jpg" alt="Pixel Crown '+c.toLowerCase()+' tote bag">';
  if(p.id==='mug')return '<img class="tee-photo" src="assets/coffee-mug-'+(c==='White'?'white':'black')+'.jpeg" alt="Pixel Crown '+c.toLowerCase()+' coffee mug">';
  var a=CL[c]||CL.Black,E=c==='White'?'#b8b8b8':'#3c3c3c',F='fill="url(#f'+c+')" stroke="'+E+'"',s=p.id,fold='fill="#000" opacity=".1"',
  h='<svg viewBox="0 0 200 200" role="img" aria-label="'+p.n+'"><defs><linearGradient id="f'+c+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a[0]+'"/><stop offset=".55" stop-color="'+a[1]+'"/><stop offset="1" stop-color="'+a[2]+'"/></linearGradient></defs><ellipse cx="100" cy="191" rx="64" ry="5" fill="#000" opacity=".45"/>';
  if(p.sh==='tee'){
    h+='<g'+(s==='tee-over'?' transform="translate(-12 0) scale(1.12 1)"':'')+'><path d="M60 24L85 14Q100 30 115 14L140 24L182 58L160 82L143 69V184Q100 190 57 184V69L40 82L18 58Z" '+F+'/><path d="M60 24L57 69M140 24L143 69" stroke="'+E+'" opacity=".6" fill="none"/><path d="M57 120Q100 134 143 120V132Q100 146 57 132Z" '+fold+'/><path d="M57 176Q100 182 143 176" stroke="'+E+'" fill="none" opacity=".7"/><path d="M85 14Q100 '+(back?'24':'38')+' 115 14" fill="none" stroke="'+E+'" stroke-width="3"/>'+(back?lgo(c,88,34,24):lgo(c,110,50,24))+'</g>';
  }else if(p.sh==='hoodie'){
    var j=s==='jacket';
    h+='<path d="M62 26Q100-2 138 26L184 66L172 156L148 152L146 72V186Q100 192 54 186V72L52 152L28 156L16 66Z" '+F+'/>'
     +(back?'<path d="M70 28Q100-2 130 28Q100 64 70 28Z" fill="'+a[2]+'" opacity=".6"/>':'<path d="M72 28Q100-4 128 28Q100 50 72 28Z" fill="'+a[2]+'"/>')
     +(back?'':(j?'<line x1="100" y1="46" x2="100" y2="186" stroke="#888" stroke-width="2"/><rect x="95" y="40" width="10" height="8" fill="#aaa"/><path d="M60 130L78 138M140 130L122 138" stroke="'+E+'"/>':'<path d="M92 44V82M108 44V82" stroke="#bbb" stroke-width="2.5"/><path d="M70 132H130L138 170H62Z" fill="none" stroke="'+E+'"/>'))
     +'<path d="M54 178Q100 186 146 178V186Q100 192 54 186Z" '+fold+'/>'+(back?lgo(c,88,62,24):lgo(c,108,58,22));
  }else if(s==='cap'){
    h+='<path d="M40 112Q40 50 100 48Q160 50 160 112Z" '+F+'/><path d="M100 48V112M70 56Q62 84 60 112M130 56Q138 84 140 112" stroke="'+E+'" fill="none" opacity=".6"/><circle cx="100" cy="48" r="5" fill="'+a[2]+'"/>'
     +(back?'<path d="M40 112Q100 120 160 112L158 120Q100 128 42 120Z" fill="'+a[2]+'"/><rect x="72" y="98" width="56" height="10" rx="3" fill="'+a[2]+'"/><rect x="94" y="96" width="12" height="14" fill="none" stroke="#999"/>':'<path d="M30 112Q100 90 170 112Q150 136 100 136Q50 136 30 112Z" fill="'+a[2]+'" stroke="'+E+'"/>'+lgo(c,82,70,36));
  }else if(s==='tote'){
    h+='<path d="M75 72Q75 22 100 22Q125 22 125 72" fill="none" stroke="'+a[1]+'" stroke-width="7"/><path d="M50 70H150L158 184Q100 190 42 184Z" '+F+'/><path d="M50 70H150L151 82H49Z" '+fold+'/>'+lgo(c,78,108,44);
  }else if(s==='case'){
    h+='<rect x="62" y="16" width="76" height="164" rx="18" '+F+'/><rect x="70" y="24" width="32" height="34" rx="8" fill="#050505" stroke="#444"/><circle cx="80" cy="34" r="7" fill="#1a1a1a" stroke="#555"/><circle cx="92" cy="48" r="7" fill="#1a1a1a" stroke="#555"/>'+lgo(c,76,100,48);
  }else if(s==='stickers'){
    h+='<rect x="30" y="30" width="140" height="140" rx="8" fill="#efefef" stroke="#bbb"/><circle cx="74" cy="76" r="28" fill="#111" stroke="#D6A43B" stroke-width="3"/>'+lgo('Black',58,66,32)+'<rect x="110" y="48" width="44" height="44" rx="8" fill="#D6A43B"/>'+lgo('White',118,60,28)+'<rect x="48" y="116" width="104" height="38" rx="8" fill="#111" stroke="#D6A43B" stroke-width="2"/>'+lgo('Black',80,124,40);
  }else if(s==='pins'){
    h+='<rect x="46" y="34" width="108" height="132" rx="6" fill="#1a1a1a" stroke="#4a3a14"/><circle cx="100" cy="92" r="32" fill="#0c0c0c" stroke="#D6A43B" stroke-width="5"/>'+lgo('Black',80,80,40)+'<rect x="70" y="140" width="60" height="4" rx="2" fill="#D6A43B" opacity=".6"/>';
  }else if(s==='mug'){
    h+='<path d="M138 74Q174 74 174 108Q174 142 138 142" fill="none" stroke="'+a[1]+'" stroke-width="9"/><path d="M54 56H140V152Q140 174 118 174H76Q54 174 54 152Z" '+F+'/><ellipse cx="97" cy="56" rx="43" ry="8" fill="'+a[2]+'" stroke="'+E+'"/><path d="M62 70V150" stroke="#fff" opacity=".12" stroke-width="6"/>'+lgo(c,72,98,50);
  }else if(s==='notebook'){
    h+='<rect x="54" y="26" width="92" height="148" rx="6" '+F+'/><rect x="54" y="26" width="14" height="148" rx="4" fill="'+a[2]+'"/><rect x="130" y="26" width="6" height="148" fill="#333"/><rect x="54" y="168" width="92" height="6" fill="#000" opacity=".25"/>'+lgo(c,76,70,48);
  }else if(s==='deskmat'){
    h+='<rect x="12" y="60" width="176" height="86" rx="10" '+F+'/><rect x="18" y="66" width="164" height="74" rx="7" fill="none" stroke="#666" stroke-dasharray="3 3"/><path d="M12 100H188M70 60V146M130 60V146" stroke="#fff" opacity=".05"/>'+lgo(c,78,86,44);
  }else{
    h+='<rect x="48" y="48" width="104" height="104" rx="16" '+F+'/><rect x="54" y="54" width="92" height="92" rx="12" fill="none" stroke="#666" stroke-dasharray="3 3"/>'+lgo(c,74,84,52);
  }
  return h+'</svg>';
}
function pcard(p){var c=p.col[0],photo=p.id==='tee-white'||p.id==='tee-black'||p.id==='hoodie'||p.id==='tee-over'||p.id==='jacket'||p.id==='cap'||p.id==='tote'||p.id==='mug'||p.id==='notebook'||p.id==='pins';return '<div class="pc"><a class="pa" href="#p-'+p.id+'"><div class="pt"><div class="ft">'+art(p,c,0)+'</div>'+(photo?'':'<div class="bk">'+art(p,c,1)+'</div>')+'</div><span class="cat">'+p.c+'</span><h3>'+p.n+'</h3></a><div class="pr"><span>'+money(p.p)+'</span><button class="hb'+(WISH.indexOf(p.id)>-1?' on':'')+'" data-w="'+p.id+'" aria-label="Toggle wishlist">\u2665</button></div></div>'}
function renderGrid(){
  var L=PR.filter(function(p){return(CAT==='All'||p.c===CAT)&&(!WO||WISH.indexOf(p.id)>-1)&&p.n.toLowerCase().indexOf(Q)>-1});
  $('mgrid').innerHTML=L.length?L.map(pcard).join(''):'<p class="nf">No products match.</p>';
  $('wo').classList.toggle('on',WO);
}
function drawProd(){
  var p=byId(SEL.id),rel=PR.filter(function(x){return x.c===p.c&&x.id!==p.id}).slice(0,4),h='';
  var teePhoto=p.id==='tee-white'||p.id==='tee-black',productPhoto=teePhoto||p.id==='hoodie'||p.id==='tee-over'||p.id==='jacket'||p.id==='cap'||p.id==='tote'||p.id==='mug'||p.id==='notebook'||p.id==='pins';
  h+='<a class="back" href="#merch">\u2190 Back to the collection</a><div class="pd"><div><div class="pbig'+(productPhoto?' tee-photo-stage':'')+'">'+art(p,SEL.col,SEL.side)+'</div>'+(productPhoto?'':'<div class="thr"><button data-s="0" class="'+(SEL.side?'':'on')+'">Front</button><button data-s="1" class="'+(SEL.side?'on':'')+'">Back</button></div>')+'</div><div>';
  h+='<div class="cin">'+p.c.toUpperCase()+'</div><h1>'+p.n+'</h1><div class="pp">'+money(p.p)+'</div><p class="pds">'+p.d+'</p>';
  h+='<div class="opt"><b>Colour</b>'+p.col.map(function(c){return p.col.length>1?'<button data-c="'+c+'" class="'+(c===SEL.col?'on':'')+'">'+c+'</button>':'<span>'+c+'</span>'}).join('')+'</div>';
  if(p.sz)h+='<div class="opt"><b>Size</b>'+['XS','S','M','L','XL','XXL'].map(function(s){return '<button data-z="'+s+'" class="'+(s===SEL.sz?'on':'')+'">'+s+'</button>'}).join('')+'</div>';
  if(p.mod)h+='<div class="opt"><b>Model</b>'+p.mod.map(function(m){return '<button data-m="'+m+'" class="'+(m===SEL.mod?'on':'')+'">'+m+'</button>'}).join('')+'</div>';
  h+='<div class="opt"><b>Availability</b><span>In stock (sample data)</span></div><div class="btns"><button class="btn p" data-add="1"><span class="btn-label">Add to Cart</span></button><button class="btn" data-w="'+p.id+'">'+(WISH.indexOf(p.id)>-1?'\u2665 In wishlist':'\u2661 Wishlist')+'</button></div></div></div>';
  h+='<h2 class="rt">Related products</h2><div class="pg">'+rel.map(pcard).join('')+'</div>';
  $('prodPage').innerHTML=h;
}
function openImagePreview(source){
  var overlay=document.createElement('div'),image=document.createElement('img'),close=document.createElement('button');
  overlay.className='image-viewer';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Product image preview');
  image.src=source.currentSrc||source.src;image.alt=source.alt;image.className='image-viewer-photo';
  close.type='button';close.className='image-viewer-close';close.setAttribute('aria-label','Close image preview');close.textContent='\u00D7';
  overlay.append(image,close);document.body.appendChild(overlay);
  function dismiss(){overlay.remove();document.removeEventListener('keydown',onKey)}
  function onKey(event){if(event.key==='Escape')dismiss()}
  overlay.addEventListener('click',function(event){if(event.target===overlay||event.target===close)dismiss()});
  document.addEventListener('keydown',onKey);close.focus();
}
function route(){
  var h=location.hash.slice(1),v=VW[h]||(h.indexOf('p-')===0?'prod':'home');
  document.body.dataset.v=v;if(v==='merch')ens('mCv');if(v==='about')ens('aCv');
  if(v==='prod'){var p=byId(h.slice(2));if(p){SEL={id:p.id,col:p.col[0],sz:p.sz?'M':'',mod:p.mod?p.mod[0]:'',side:0};drawProd()}else $('prodPage').innerHTML='<p class="nf">Product not found. <a href="#merch">Back to the collection</a></p>'}
  if(v==='merch')renderGrid();
  if(v==='home'){setAct(h&&$(h)?h:'top');if(h&&$(h))setTimeout(function(){$(h).scrollIntoView()},30);else scrollTo(0,0)}
  else{setAct(v==='about'?'about-us':'merch');scrollTo(0,0)}
  $('nl').classList.remove('open');$('burger').setAttribute('aria-expanded','false');
}
addEventListener('hashchange',route);
addEventListener('scroll',function(){if(document.body.dataset.v!=='home')return;var k='top';for(var i=0;i<SP.length;i++){var e=$(SP[i]);if(e&&e.getBoundingClientRect().top<innerHeight*.35){k=SP[i];break}}setAct(k)},{passive:true});
$('burger').onclick=function(){var o=$('nl').classList.toggle('open');this.setAttribute('aria-expanded',o)};
// cart
function lineP(l){return byId(l.id)}
function sub(){return CART.reduce(function(s,l){return s+lineP(l).p*l.q},0)}
function ship(s){return s>0&&s<2999?99:0}
async function shopProducts(){
  if(SHOP_PRODUCTS)return SHOP_PRODUCTS;
  var response=await fetch(API_BASE+'/api/shop/products',{headers:{Accept:'application/json'}});
  var data=await response.json().catch(function(){return{}});
  if(!response.ok||!Array.isArray(data.products))throw new Error(data.error||'The shop catalogue is temporarily unavailable.');
  SHOP_PRODUCTS=data.products;return SHOP_PRODUCTS;
}
async function checkoutItems(){
  var products=await shopProducts();
  return CART.map(function(line){
    var local=byId(line.id),slug=API_SLUG[line.id]||line.id,product=products.filter(function(p){return p.slug===slug})[0];
    if(!product)throw new Error(local.n+' is currently unavailable for online ordering.');
    if(line.q>10)throw new Error('Each item is limited to 10 per order.');
    var variant=(product.product_variants||[]).filter(function(v){
      return String(v.color||'').toLowerCase()===String(line.col||'').toLowerCase()&&
        String(v.size||'').toLowerCase()===String(line.sz||'').toLowerCase()&&
        String(v.model||'').toLowerCase()===String(line.mod||'').toLowerCase();
    })[0];
    if(!variant)throw new Error('The selected options for '+local.n+' are not available. Please choose another option.');
    if(!variant.in_stock)throw new Error(local.n+' is out of stock in the selected options.');
    return{variant_id:variant.id,quantity:line.q};
  });
}
async function apiPost(path,body){
  var response=await fetch(API_BASE+path,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
  var data=await response.json().catch(function(){return{}});
  if(!response.ok)throw new Error(data.error||'Checkout could not be completed. Please try again.');
  return data;
}
function loadRazorpay(){
  if(window.Razorpay)return Promise.resolve();
  if(RAZORPAY_SCRIPT)return RAZORPAY_SCRIPT;
  RAZORPAY_SCRIPT=new Promise(function(resolve,reject){
    var script=document.createElement('script');script.src='https://checkout.razorpay.com/v1/checkout.js';script.async=true;
    script.onload=function(){if(window.Razorpay)resolve();else reject(new Error('Razorpay checkout could not be loaded.'))};
    script.onerror=function(){RAZORPAY_SCRIPT=null;reject(new Error('Could not connect to Razorpay. Please try again.'))};
    document.head.appendChild(script);
  });
  return RAZORPAY_SCRIPT;
}
function checkoutNotice(message,isError){
  var box=$('checkoutNotice');if(!box)return;
  box.textContent=message;box.classList.toggle('error',!!isError);box.hidden=!message;
}
async function trackOrder(orderNumber){
  var number=orderNumber||window.prompt('Enter your Order ID (for example PC-1042):');
  if(!number)return;
  var email=window.prompt('Enter the email address used for this order:');
  if(!email)return;
  try{
    var result=await apiPost('/api/orders/track',{order_number:String(number).trim(),email:String(email).trim()});
    window.alert('Order '+result.order_number+'\\nStatus: '+result.status_label+'\\nPayment: '+result.payment_label+'\\nPlaced: '+new Date(result.created_at).toLocaleDateString());
  }catch(error){
    window.alert(error.message||'Order tracking is temporarily unavailable.');
  }
}
function orderComplete(orderNumber,paymentMethod,totalPaise){
  CART=[];save('pcCart',CART);CO=false;CHECKOUT_TOKEN='';PAYMENT_INSTANCE=null;PLACING=false;PAYMENT_VERIFYING=false;
  $('cc').textContent='0';
  var success=document.createElement('div');success.className='order-success';
  var heading=document.createElement('div');heading.className='cin';heading.textContent='ORDER CONFIRMED';
  var title=document.createElement('h3');title.textContent='Thank you for your order.';
  var number=document.createElement('p');number.append('Your order number is ');var strong=document.createElement('strong');strong.textContent=String(orderNumber);number.appendChild(strong);
  var message=document.createElement('p');message.textContent=paymentMethod==='cod'?'Pay cash when your order is delivered.':'Payment confirmed.';
  var total=document.createElement('p');total.className='order-total';total.textContent='Total: '+money(Number(totalPaise)/100);
  var close=document.createElement('button');close.className='btn p';close.type='button';close.dataset.continueShopping='';close.textContent='Continue shopping';
  var track=document.createElement('button');track.className='btn';track.type='button';track.dataset.trackOrder=String(orderNumber);track.textContent='Track My Order';
  var actions=document.createElement('div');actions.className='order-success-actions';actions.append(close,track);
  success.append(heading,title,number,message,total,actions);$('dbody').replaceChildren(success);
}
async function placeOrder(form){
  if(PLACING)return;
  if(PAYMENT_INSTANCE){PAYMENT_INSTANCE.open();return}
  var button=form.querySelector('[type="submit"]'),fields=new FormData(form),payment=fields.get('payment_method');
  PLACING=true;button.disabled=true;button.textContent='Processing...';setSlideProcessing();checkoutNotice('',false);
  try{
    var address={full_name:String(fields.get('full_name')||'').trim(),line1:String(fields.get('line1')||'').trim(),line2:String(fields.get('line2')||'').trim(),city:String(fields.get('city')||'').trim(),state:String(fields.get('state')||'').trim(),postal_code:String(fields.get('postal_code')||'').trim(),country:'IN'};
    var body={items:await checkoutItems(),email:String(fields.get('email')||'').trim(),phone:String(fields.get('phone')||'').trim(),address:address};
    if(payment==='cod'){
      var cod=await apiPost('/api/checkout/cod',Object.assign({},body,{checkoutToken:CHECKOUT_TOKEN}));
      orderComplete(cod.order_number,'cod',cod.total_paise);return;
    }
    await loadRazorpay();
    var order=await apiPost('/api/checkout',body);
    if(!order.key_id||!order.razorpay_order_id)throw new Error('Online payment is not available yet. Choose Cash on Delivery or try again later.');
    var options={key:order.key_id,order_id:order.razorpay_order_id,amount:order.amount,currency:order.currency,name:'Pixel Crown Studios',description:'Order '+order.order_number,handler:async function(result){
      PAYMENT_VERIFYING=true;
      try{
        var verified=await apiPost('/api/payments/verify',result);
        orderComplete(verified.order_number,'razorpay',order.amount);
      }catch(error){
        PLACING=false;PAYMENT_INSTANCE=null;PAYMENT_VERIFYING=false;button.disabled=true;
        checkoutNotice('Payment was submitted but could not be confirmed here. Do not retry the payment; please contact Pixel Crown Studios support.',true);
      }
    },modal:{ondismiss:function(){
      if(PLACING&&!PAYMENT_VERIFYING){PLACING=false;button.disabled=false;button.textContent='Resume Razorpay payment';resetSlideConfirm();checkoutNotice('Payment was not completed. Your cart is saved; resume payment to try again.',true)}
    }}};
    PAYMENT_INSTANCE=new window.Razorpay(options);
    form.querySelectorAll('input').forEach(function(input){input.disabled=true});
    PAYMENT_INSTANCE.on('payment.failed',function(){
      PLACING=false;PAYMENT_VERIFYING=false;button.disabled=false;button.textContent='Retry Razorpay payment';resetSlideConfirm();
      checkoutNotice('Payment was not completed. Your cart is unchanged. You can retry the same payment safely.',true);
    });
    PAYMENT_INSTANCE.open();
  }catch(error){
    PLACING=false;button.disabled=false;button.textContent='CONFIRM ORDER';resetSlideConfirm();
    checkoutNotice(error.message||'Checkout could not be completed. Please try again.',true);
  }
}
function drawCart(){
  var n=CART.reduce(function(s,l){return s+l.q},0),s=sub(),h='';$('cc').textContent=n;
  if(!CART.length){$('drawer').classList.remove('order-mode');h='<p class="nf">Your cart is empty.</p>';}
  else{
    h=CART.map(function(l,i){var p=lineP(l);return '<div class="cl2'+(CO?' order-item':'')+'"><div class="th">'+art(p,l.col,0)+'</div><div><b>'+p.n+'</b><br><small>'+l.col+(l.sz?' / '+l.sz:'')+(l.mod?' / '+l.mod:'')+'</small>'+ (CO?'<p class="order-item-desc">'+p.d+'</p><div class="order-item-qty">Quantity: '+l.q+'</div>':'<div class="qty"><button data-q="'+i+':-1" aria-label="Decrease quantity">-</button>'+l.q+'<button data-q="'+i+':1" aria-label="Increase quantity">+</button><button data-rm="'+i+'" style="width:auto;padding:0 8px;margin-left:6px">Remove</button></div>')+'</div><div>'+money(p.p*l.q)+'</div></div>'}).join('');
    h+='<div class="sum"><div><span>Estimated subtotal</span><span>'+money(s)+'</span></div><div><span>Estimated shipping</span><span>'+(ship(s)?money(ship(s)):'Free')+'</span></div><div class="tot"><span>Estimated total</span><span>'+money(s+ship(s))+'</span></div></div>';
    if(!CO){$('drawer').classList.remove('order-mode');h+='<div class="btns"><button class="btn p" data-co="1">Checkout</button></div>';}
    else{
      $('drawer').classList.add('order-mode');
      h='<div class="order-slide-head"><img src="assets/logo-wordmark.png" alt="Pixel Crown Studios"><div><span>PIXEL CROWN STUDIOS</span><small>CREATE • PLAY • INSPIRE</small></div></div><div class="order-slide-title"><div class="cin">SECURE CHECKOUT</div><h1>PLACE YOUR ORDER</h1><p>Complete your details and confirm your Pixel Crown order.</p></div><div class="order-grid"><div class="order-left"><h2>Your items</h2>'+h+'<div class="secure-checkout"><span>🔒</span><div><b>Secure checkout</b><small>Your order details are stored securely with Supabase.</small></div></div><div class="order-secondary-actions"><button class="btn" type="button" data-continue-shopping>Continue Shopping</button><button class="btn" type="button" data-track-order>Track My Order</button></div></div><div class="order-right"><form id="checkoutForm" class="checkout-form"><p class="checkout-help">Enter your delivery details. The final price and shipping are calculated securely when your order is placed.</p><label>Full Name<input name="full_name" autocomplete="name" required minlength="2" maxlength="100"></label><label>Email Address<input name="email" type="email" autocomplete="email" required maxlength="254"></label><label>Mobile Number<input name="phone" type="tel" autocomplete="tel" required pattern="[0-9+()\\-\\s]{8,30}" maxlength="30"></label><label>Delivery Address<input name="line1" autocomplete="address-line1" required minlength="3" maxlength="200"></label><label>Address Line 2 <span>(optional)</span><input name="line2" autocomplete="address-line2" maxlength="200"></label><div class="address-row"><label>City<input name="city" autocomplete="address-level2" required minlength="2" maxlength="100"></label><label>State<input name="state" autocomplete="address-level1" required minlength="2" maxlength="100"></label></div><label>PIN Code<input name="postal_code" inputmode="numeric" autocomplete="postal-code" pattern="[1-9][0-9]{5}" required title="Enter a 6-digit Indian PIN code"></label><fieldset class="payment-options"><legend>Payment Method</legend><label><input type="radio" name="payment_method" value="cod" checked> Cash on Delivery</label><label><input type="radio" name="payment_method" value="razorpay"> Pay online with UPI</label></fieldset><div id="checkoutNotice" class="checkout-notice" role="alert" hidden></div><div class="slide-confirm checkout-submit" role="slider" tabindex="0" aria-label="Slide to confirm order" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="slide-confirm-text">SLIDE TO CONFIRM ORDER</span><span class="slide-confirm-track"></span><span class="slide-confirm-handle" tabindex="-1">»</span></div><button type="submit" hidden>CONFIRM ORDER</button></form></div></div>';
    }
  }
  $('dbody').innerHTML=h;save('pcCart',CART);
}
function openCart(o){$('drawer').classList.toggle('open',o);$('dov').hidden=!o;if(o)drawCart()}
$('cartBtn').onclick=function(){CO=false;openCart(true)};$('dx').onclick=$('dov').onclick=function(){openCart(false)};
$('ms').addEventListener('input',function(e){Q=e.target.value.toLowerCase();renderGrid()});
document.addEventListener('click',function(e){
  var image=e.target.closest('img.tee-photo');
  if(image){e.preventDefault();openImagePreview(image);return}
  var t=e.target.closest('[data-w],[data-c],[data-z],[data-s],[data-add],[data-cat],[data-wo],[data-q],[data-rm],[data-co],[data-m],[data-retry-payment],[data-continue-shopping],[data-track-order]');if(!t||document.body.classList.contains('ed'))return;
  if(t.dataset.retryPayment!==undefined){if(PAYMENT_INSTANCE)PAYMENT_INSTANCE.open();return}
  if(t.dataset.continueShopping!==undefined){openCart(false);return}
  if(t.dataset.trackOrder!==undefined){trackOrder(t.dataset.trackOrder||'');return}
  var v=document.body.dataset.v;
  if(t.dataset.w){var i=WISH.indexOf(t.dataset.w);if(i>-1)WISH.splice(i,1);else WISH.push(t.dataset.w);save('pcWish',WISH);v==='prod'?drawProd():renderGrid();return}
  if(t.dataset.c){SEL.col=t.dataset.c;drawProd();return}
  if(t.dataset.z){SEL.sz=t.dataset.z;drawProd();return}
  if(t.dataset.m){SEL.mod=t.dataset.m;drawProd();return}
  if(t.dataset.s){SEL.side=+t.dataset.s;drawProd();return}
  if(t.dataset.cat){CAT=t.dataset.cat;WO=false;document.querySelectorAll('.chip[data-cat]').forEach(function(c){c.classList.toggle('on',c.dataset.cat===CAT)});renderGrid();return}
  if(t.dataset.wo){WO=!WO;renderGrid();return}
  if(t.dataset.add!==undefined){var ex=CART.filter(function(l){return l.id===SEL.id&&l.col===SEL.col&&l.sz===SEL.sz&&(l.mod||'')===(SEL.mod||'')})[0];if(ex)ex.q++;else CART.push({id:SEL.id,col:SEL.col,sz:SEL.sz,mod:SEL.mod,q:1});CO=false;openCart(true);return}
  if(t.dataset.q){var a=t.dataset.q.split(':'),l=CART[+a[0]];l.q+=+a[1];if(l.q<1)CART.splice(+a[0],1);CHECKOUT_TOKEN='';drawCart();return}
  if(t.dataset.rm){CART.splice(+t.dataset.rm,1);CHECKOUT_TOKEN='';drawCart();return}
  if(t.dataset.co){CO=true;CHECKOUT_TOKEN=crypto.randomUUID();PAYMENT_INSTANCE=null;drawCart()}
});
document.addEventListener('submit',function(e){
  if(e.target&&e.target.id==='checkoutForm'){e.preventDefault();placeOrder(e.target)}
});
var SLIDE_CONFIRM=null;
function resetSlideConfirm(){
  document.querySelectorAll('.slide-confirm').forEach(function(slide){
    slide.style.setProperty('--slide-x','0px');
    slide.setAttribute('aria-valuenow','0');
    slide.classList.remove('is-confirmed','is-processing');
    slide.querySelector('.slide-confirm-text').textContent='SLIDE TO CONFIRM ORDER';
  });
}
function setSlideProcessing(){
  document.querySelectorAll('.slide-confirm').forEach(function(slide){
    var track=slide.querySelector('.slide-confirm-track'),handle=slide.querySelector('.slide-confirm-handle');
    var maxX=Math.max(0,track.getBoundingClientRect().width-handle.getBoundingClientRect().width-8);
    slide.style.setProperty('--slide-x',maxX+'px');
    slide.setAttribute('aria-valuenow','100');
    slide.classList.remove('is-confirmed');
    slide.classList.add('is-processing');
    slide.querySelector('.slide-confirm-text').textContent='PROCESSING...';
  });
}
function setSlideToEnd(slide){
  var track=slide.querySelector('.slide-confirm-track'),handle=slide.querySelector('.slide-confirm-handle');
  var maxX=Math.max(0,track.getBoundingClientRect().width-handle.getBoundingClientRect().width-8);
  slide.style.setProperty('--slide-x',maxX+'px');
  slide.setAttribute('aria-valuenow','100');
  slide.classList.add('is-confirmed');
}
function submitCheckout(){
  var form=$('checkoutForm');
  if(form)form.requestSubmit();
}
document.addEventListener('pointerdown',function(e){
  var handle=e.target.closest('.slide-confirm-handle');
  if(!handle||handle.closest('.slide-confirm').classList.contains('is-processing'))return;
  var slide=handle.closest('.slide-confirm'),track=slide.querySelector('.slide-confirm-track');
  var rect=track.getBoundingClientRect(),handleRect=handle.getBoundingClientRect();
  SLIDE_CONFIRM={slide:slide,handle:handle,startX:e.clientX,maxX:Math.max(0,rect.width-handleRect.width-8),currentX:0};
  handle.setPointerCapture(e.pointerId);
  e.preventDefault();
});
document.addEventListener('pointermove',function(e){
  if(!SLIDE_CONFIRM)return;
  var x=Math.max(0,Math.min(SLIDE_CONFIRM.maxX,e.clientX-SLIDE_CONFIRM.startX));
  SLIDE_CONFIRM.currentX=x;
  SLIDE_CONFIRM.slide.style.setProperty('--slide-x',x+'px');
  SLIDE_CONFIRM.slide.setAttribute('aria-valuenow',String(Math.round(x/SLIDE_CONFIRM.maxX*100||0)));
});
document.addEventListener('pointerup',function(e){
  if(!SLIDE_CONFIRM)return;
  var state=SLIDE_CONFIRM;SLIDE_CONFIRM=null;
  if(state.currentX/state.maxX>=.78){
    setSlideToEnd(state.slide);
    submitCheckout();
  }else resetSlideConfirm();
});
document.addEventListener('keydown',function(e){
  var slide=e.target.closest('.slide-confirm');
  if(!slide||slide.classList.contains('is-processing'))return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();submitCheckout()}
  if(e.key==='ArrowRight'){e.preventDefault();setSlideToEnd(slide);submitCheckout()}
  if(e.key==='ArrowLeft'||e.key==='Escape'){e.preventDefault();resetSlideConfirm()}
});
document.addEventListener('invalid',function(e){
  if(e.target&&e.target.form&&e.target.form.id==='checkoutForm')resetSlideConfirm();
},true);
document.addEventListener('input',function(e){
  if(e.target&&e.target.form&&e.target.form.id==='checkoutForm'&&!PLACING&&!PAYMENT_INSTANCE)CHECKOUT_TOKEN=crypto.randomUUID();
});
// careers form (validation only until the backend is connected)
$('cf').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target,n=f.elements.cname.value.trim(),m=f.elements.cemail.value.trim(),fl=f.elements.cresume.files[0],er=[];
  if(n.length<2)er.push('Enter your name.');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m))er.push('Enter a valid email.');
  if(!fl)er.push('Attach your resume.');else if(!/\.(pdf|docx?)$/i.test(fl.name)||fl.size>5242880)er.push('Resume must be a PDF, DOC or DOCX under 5 MB.');
  $('cerr').textContent=er.join(' ');if(er.length)return;
  $('cok').hidden=false;$('cok').textContent='Thanks, '+n+'. Your details look valid, but this preview is not connected to the secure application backend yet, so nothing has been sent or stored.';f.hidden=true;
});
drawCart();route();
})();
// Reveal on scroll
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
// Contact form validation
var f=document.getElementById('f');
f.addEventListener('submit',function(e){
  e.preventDefault();var ok=true;
  function chk(n,bad,msg){var el=f.elements[n],er=el.parentNode.querySelector('.err');er.textContent=bad(el.value.trim())?msg:'';if(bad(el.value.trim()))ok=false}
  chk('name',function(v){return v.length<2},'Please enter your name.');
  chk('email',function(v){return !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)},'Please enter a valid email.');
  chk('subject',function(v){return v.length<3},'Please add a subject.');
  chk('message',function(v){return v.length<10},'Message should be at least 10 characters.');
  if(!ok)return;
  var o=document.getElementById('ok');o.hidden=false;o.textContent='Thanks, '+f.elements.name.value.trim()+'. Your details look valid, but this preview is not connected to our server yet, so your message has not been sent or stored.';f.hidden=true;
});
})();
