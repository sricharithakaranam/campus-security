--
-- PostgreSQL database dump
--

\restrict 6n03an4fPetDmYx1GRZiV4PTKDaBBgwpUZhgmHv6PxTot5c34J7cFNtTXMWR274

-- Dumped from database version 18.6
-- Dumped by pg_dump version 18.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: cameras; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.cameras VALUES (1, 'Main Entrance Camera', 'College Main Entrance', 'online');


--
-- Data for Name: students; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.students VALUES (11, '232U1A3221', 'Karanam Sri Charitha', 'Data Science', 4, '2026-10-08 21:23:21.198139');
INSERT INTO public.students VALUES (12, '232U1A3213', 'Vijaya Saradhi', 'Mech', 3, '2026-10-08 21:29:10.585677');
INSERT INTO public.students VALUES (13, '232U1A3249', 'Shaik Rahmate Nazia', 'Data Science', 4, '2026-10-12 09:15:06.025912');
INSERT INTO public.students VALUES (14, '232U1A3262', 'Vanapalli Lahari ', 'Data Science', 4, '2026-10-12 09:16:25.52701');
INSERT INTO public.students VALUES (15, '232U1A3239', 'Pollai Likhith', 'Data Science', 4, '2026-10-13 13:05:03.226112');
INSERT INTO public.students VALUES (19, '232U1A3237', 'Pendem Kranthi ', 'Data Science', 4, '2026-10-13 13:06:58.30178');
INSERT INTO public.students VALUES (21, '232U1A3202', 'Athirala Vasanthi', 'Data Science', 4, '2026-10-13 13:10:16.42023');


--
-- Data for Name: entry_events; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.entry_events VALUES (1, 11, 1, 'entry', 0.87, '2026-10-08 21:51:36.122525', 'approved');
INSERT INTO public.entry_events VALUES (2, 11, 1, 'entry', 0.67, '2026-10-12 09:14:12.307003', 'approved');
INSERT INTO public.entry_events VALUES (3, 13, 1, 'entry', 0.81, '2026-10-12 09:15:17.9652', 'approved');
INSERT INTO public.entry_events VALUES (4, 13, 1, 'entry', 0.37, '2026-10-12 09:15:30.894301', 'approved');
INSERT INTO public.entry_events VALUES (5, 13, 1, 'entry', 0.43, '2026-10-12 09:15:41.812786', 'approved');
INSERT INTO public.entry_events VALUES (6, 14, 1, 'entry', 0.87, '2026-10-12 09:16:38.567215', 'approved');
INSERT INTO public.entry_events VALUES (7, 11, 1, 'entry', 0.70, '2026-10-12 09:16:44.939191', 'approved');
INSERT INTO public.entry_events VALUES (8, 14, 1, 'entry', 0.67, '2026-10-12 09:16:52.372553', 'approved');
INSERT INTO public.entry_events VALUES (9, 11, 1, 'entry', 0.68, '2026-10-12 09:17:21.553723', 'approved');
INSERT INTO public.entry_events VALUES (10, 14, 1, 'entry', 0.60, '2026-10-12 09:17:27.262818', 'approved');
INSERT INTO public.entry_events VALUES (11, 13, 1, 'entry', 0.76, '2026-10-12 09:17:34.086655', 'approved');
INSERT INTO public.entry_events VALUES (12, 14, 1, 'entry', 0.59, '2026-10-12 09:54:08.067717', 'approved');
INSERT INTO public.entry_events VALUES (13, 11, 1, 'entry', 0.67, '2026-10-12 09:54:20.031153', 'approved');
INSERT INTO public.entry_events VALUES (14, 14, 1, 'entry', 0.63, '2026-10-12 09:54:39.900264', 'approved');
INSERT INTO public.entry_events VALUES (15, 13, 1, 'entry', 0.54, '2026-10-12 09:54:39.938578', 'approved');
INSERT INTO public.entry_events VALUES (16, 11, 1, 'entry', 0.68, '2026-10-12 10:00:52.495429', 'approved');
INSERT INTO public.entry_events VALUES (17, 13, 1, 'entry', 0.53, '2026-10-12 10:00:52.537441', 'approved');
INSERT INTO public.entry_events VALUES (18, 14, 1, 'entry', 0.46, '2026-10-12 10:01:25.487628', 'approved');
INSERT INTO public.entry_events VALUES (19, 11, 1, 'entry', 0.73, '2026-10-12 10:01:35.709275', 'approved');
INSERT INTO public.entry_events VALUES (20, 13, 1, 'entry', 0.36, '2026-10-12 10:10:56.420745', 'approved');
INSERT INTO public.entry_events VALUES (21, NULL, 1, 'unknown', 0.21, '2026-10-12 10:10:56.450735', 'pending');
INSERT INTO public.entry_events VALUES (22, NULL, 1, 'unknown', 0.32, '2026-10-12 10:11:05.854372', 'pending');
INSERT INTO public.entry_events VALUES (23, NULL, 1, 'unknown', 0.16, '2026-10-13 09:59:00.647484', 'pending');
INSERT INTO public.entry_events VALUES (24, 11, 1, 'entry', 0.51, '2026-10-13 09:59:00.693834', 'approved');
INSERT INTO public.entry_events VALUES (25, 13, 1, 'entry', 0.70, '2026-10-13 13:03:53.014836', 'approved');
INSERT INTO public.entry_events VALUES (26, 11, 1, 'entry', 0.59, '2026-10-13 13:03:59.254636', 'approved');
INSERT INTO public.entry_events VALUES (27, 14, 1, 'entry', 0.61, '2026-10-13 13:04:04.245649', 'approved');
INSERT INTO public.entry_events VALUES (28, NULL, 1, 'unknown', 0.32, '2026-10-13 13:05:31.584425', 'pending');
INSERT INTO public.entry_events VALUES (29, NULL, 1, 'unknown', 0.29, '2026-10-13 13:05:54.470437', 'pending');
INSERT INTO public.entry_events VALUES (30, NULL, 1, 'unknown', 0.26, '2026-10-13 13:06:06.973595', 'pending');
INSERT INTO public.entry_events VALUES (31, 11, 1, 'entry', 0.37, '2026-10-13 13:07:24.971652', 'approved');
INSERT INTO public.entry_events VALUES (32, 14, 1, 'entry', 0.61, '2026-10-13 13:07:49.041238', 'approved');
INSERT INTO public.entry_events VALUES (33, 13, 1, 'entry', 0.71, '2026-10-13 13:07:49.064397', 'approved');
INSERT INTO public.entry_events VALUES (34, NULL, 1, 'unknown', 0.22, '2026-10-13 13:08:06.338458', 'pending');
INSERT INTO public.entry_events VALUES (35, 11, 1, 'entry', 0.37, '2026-10-13 13:09:21.35551', 'approved');
INSERT INTO public.entry_events VALUES (36, 11, 1, 'entry', 0.40, '2026-10-13 13:10:41.197854', 'approved');
INSERT INTO public.entry_events VALUES (37, 13, 1, 'entry', 0.49, '2026-10-13 13:10:41.225361', 'approved');
INSERT INTO public.entry_events VALUES (38, NULL, 1, 'unknown', 0.35, '2026-10-13 13:10:53.637401', 'pending');
INSERT INTO public.entry_events VALUES (39, NULL, 1, 'unknown', 0.34, '2026-10-13 13:11:11.110763', 'pending');
INSERT INTO public.entry_events VALUES (40, 13, 1, 'entry', 0.60, '2026-10-13 13:11:16.266738', 'approved');
INSERT INTO public.entry_events VALUES (41, NULL, 1, 'unknown', 0.27, '2026-10-13 13:12:33.277251', 'pending');
INSERT INTO public.entry_events VALUES (42, 11, 1, 'entry', 0.36, '2026-10-13 13:12:36.850073', 'approved');
INSERT INTO public.entry_events VALUES (43, 13, 1, 'entry', 0.37, '2026-10-13 13:12:49.456928', 'approved');
INSERT INTO public.entry_events VALUES (44, 11, 1, 'entry', 0.46, '2026-10-13 13:13:07.033901', 'approved');
INSERT INTO public.entry_events VALUES (45, 11, 1, 'entry', 0.71, '2026-11-06 23:03:13.038182', 'approved');
INSERT INTO public.entry_events VALUES (46, 11, 1, 'entry', 0.63, '2026-12-17 09:43:05.592234', 'approved');
INSERT INTO public.entry_events VALUES (47, 14, 1, 'entry', 0.73, '2026-12-17 09:43:12.137448', 'approved');
INSERT INTO public.entry_events VALUES (48, 13, 1, 'entry', 0.70, '2026-12-17 09:43:19.817543', 'approved');
INSERT INTO public.entry_events VALUES (49, 14, 1, 'entry', 0.70, '2026-12-17 12:13:46.905024', 'approved');
INSERT INTO public.entry_events VALUES (50, 14, 1, 'entry', 0.60, '2026-12-17 12:14:44.392468', 'approved');
INSERT INTO public.entry_events VALUES (51, 11, 1, 'entry', 0.67, '2026-12-18 10:15:40.389477', 'approved');
INSERT INTO public.entry_events VALUES (52, 14, 1, 'entry', 0.59, '2026-12-18 10:49:36.637382', 'approved');
INSERT INTO public.entry_events VALUES (53, 11, 1, 'entry', 0.68, '2026-12-18 10:49:36.653034', 'approved');


--
-- Data for Name: face_embeddings; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.face_embeddings VALUES (1, 11, '\x80059576020000000000008c136e756d70792e5f636f72652e6e756d65726963948c0b5f66726f6d62756666657294939428960002000000000000d082a0bfdedeadbe8696284042900d40ce59014058af52bfbf71a4be381a693f950f1ac04325033f9e5c21bf783a4440540ac53f9dbbec3edd23af3f961033c08932b1bf381b4dc0a22ca7bd380ea1be783e4ebf7b548a3f8dbd41bf04ad933f2e83cfbf9cd0ca3f1310fb3edee9873d66011a3e28cd833ca0d1cbbfa02e373c9ba37abfb312283e5f4fe1beda23503f2a5dfebd17962c3f5397acbeb89bef3b10292c3fe0be70bf428692bf1c520f3f4cee12bcbb77d6be4cc3abbf4bd01cbf49bfeabfca3c363ebfe1b93fd262083e141cd2bff6c5bcbf3c3f0b40850809c0c6c655bf1bd7ccbf503a2ebc9ee1c53ed113083f7b59563fb3e023c0e5657bbf7a83313f5acb8ebe109dda3f957f0f408531043d2c1cdc3d2b1994bf0787efbef08d373fa58684bfa375993f2d3886bfe15e223f5f5290bff2a124c0b0f6babf1ec9a3bfd68ad33e7151c3bed0e587bfccb0393ee909243faad985bea2d175bf8d2703406a265c3f1eddd0bf901e23407a40ad3f8e1fb93f47d220c0d66cbebfc36109be23c248bf20249cbfb45b9e3eccfc0e3e8d382ebf88d8523ff09d4c3f04c5e2be4a1a743e9cacb0be2868413e611a323eec8c5ebfc3369e3ee11f09bfbea531c0ad009a3f4ad429bf1092c5be6bf49e3e1138d73e1d377fbe62750dc0462ba43fe0b6c63f3fdc983f458bc4bf9c49b5bf2c1323c05cc30e3ea3868bbe948c056e756d7079948c0564747970659493948c02663494898887945294284b038c013c944e4e4e4affffffff4affffffff4b007494624b014b8086948c014394749452942e', '2026-10-08 21:23:21.47362');
INSERT INTO public.face_embeddings VALUES (2, 12, '\x80059576020000000000008c136e756d70792e5f636f72652e6e756d65726963948c0b5f66726f6d6275666665729493942896000200000000000077d77ebe6b17bbbec23d0e40d936c83e9bd8a43fd6d5ac3ea1d52e3fc706b03f6ed428be0820ac3c62c65b3f14648a3f28eac33f3e419c3f82e7843ff0c393bf8ae3773f44faaa3ee4151dc08028233fcc2bdc3f4e44983ea96597bfb35e0b40661ad13fb6c2c9bf6032d7bd5e3ec0bf768b093ef4d0dbbfb9aad7bf2090593cd63fd33e5a74c53ea4efdbbf1ea8a93f02bf2bbe993da8bee98eaf3ffbd7ba3f1ae804bf7e051f3f647fe5be90080b404bef983ef720a0bf1b07a0bf6078113f424bce3d068749bf5b5e543f1ecd11c010099c3d8475983eedcd003fa15f213fb67a0b3d1a1fcb3fa827e3be28b04e3f35b5c43f0f24a23ef821c9bfeec9703fd4f0df3ebac606c0c017de3f1f488a3f6cb48ebed046af3cac5fdb3e96d958be2dda1abfbb2afabe5401c13f4aae21bf04555dbe469485bfa6ea03bf0efb4bbf6795a7bfaa4b38bee41f323fab5a423fdb7844bfdc662cbf2b4c4b3fe1ff0dbf6670833eb59a25bf1bb4f23e19d633bfa808dd3ccc44a53e643e233f7a52983ed3b0a8bf9e18d43cbc629e3fb6948ebfbcdf043e922c1bbf39e4d1bdb03a3a3e2242433f09af28bfc803213f7539873e0e9dd9bfe7651d4040f088be4cc453bf660411bf8cba8e3f61adca3e2bb661bfd0d01abf65eb163f114d013f59b53dbfbfd68b3fa31321bf9c2fab3f7847f8bf914fb3bfe9d7403fac68373f13bdc13f948c056e756d7079948c0564747970659493948c02663494898887945294284b038c013c944e4e4e4affffffff4affffffff4b007494624b014b8086948c014394749452942e', '2026-10-08 21:29:10.769802');
INSERT INTO public.face_embeddings VALUES (3, 13, '\x80059576020000000000008c136e756d70792e5f636f72652e6e756d65726963948c0b5f66726f6d6275666665729493942896000200000000000066200abffc9dd13f8f76a93facf0a43f126200406cae673f378aabbfcf12a33f39fb54bfbfa3da3e2eb387be36b7183f51f8113fcff733c03b90f03fdd5ea2bfe29012c076c157bf14cb903e0380a3bf6736ddbf8ff4e83e164d6fbe8eacba3f58742ebe6f7e113fb7851dbfae4f41be7c91f53eb6389f3f9765f0bef0d901c0ebd1c9bf812221bfa44077bf563cfa3f485c043eb53bac3e4585ba3f4875953f53fad0bfcc4199bfc63b294031b4cebeaf1e8abf8ea5eb3ef2f2943eb2cb3bbe34d5a8bf17c7f23eadf61e3ef9c8933ea4f9de3d755014400a5af63ee142cbbf58e32dc0eb6a02c086d7d9bf1ac560bf8eb6b3bf4e0bde3f95950cc064ade3bf59370c3fc91329bfb1789e3ec6330640b87972bf5d6a20bf63e330be5ee30cbe845860bff496e03ef040c23df8cfe9bfe2350f3e94ef0a3f48c2453fc08180bf84d2f0be304bde3ec74e0ebe5812d3befa0e8fbfd30947bfb38afc3d5e762cc0fb7205bf48d66e3ffeecbebf8e5f293f05cb6b40ab0ea8bf501b253f58e66d3f3cbade3e4649abbffdf007c08e5a383f28c60a3f240de73f988d673dd0af133e222faf3d46f09fbfed2db33ef90ed23e8c8001c09831203d18f5b8bd6c56cebed2e68b3e940e00407e213f3f28c9553f2030c9bcc8ab3c3fa3caa73f1fd13bbf6fc2843f30ff8abc4c9538bffb9670bf701c6e3fe336a6be44a5bb3f04322840948c056e756d7079948c0564747970659493948c02663494898887945294284b038c013c944e4e4e4affffffff4affffffff4b007494624b014b8086948c014394749452942e', '2026-10-12 09:15:06.352433');
INSERT INTO public.face_embeddings VALUES (4, 14, '\x80059576020000000000008c136e756d70792e5f636f72652e6e756d65726963948c0b5f66726f6d62756666657294939428960002000000000000dab450be4e57203fd2971440a4c68f3f0d97823ffa363ebf945a9e3e6ee8453e02a70dbf9ad7263fac8bbf3d88c11b3f052f833ff21723bf34d0723f9dfbb5bf9201123f8e3c69bf5f1a4b3fdf61acbf2b2126bd366aaf3ffb377cbf259eae3e873c14c009b31cbfa687bbbe4484e43fc543bf3e295905406df6e83e30258ebf49b380bea72a05bf498a9abfd20754bf401d093fb5de003ff4cc05bfcb0e7e3f3c1cbd3e7cb01bbe9c2bba3ffa6cc03f82e8dfbfb4f7d3bf41bf6ebdd084833d68d789bf18380d3fe8d9a73fb073e93fa292993fc9963cc03bc81840fc7c69beca4882bfc6dd9fbf1c70203fd07ec3bfb32016bf78789d3ee79c69bf67c2da3d50459d3f102e1c3d0068c63f005a263f4d0f973ffef263bf5a4a803f1ec130bebe42dbbe897119c01b887a3f142e003fc475d2beeede79bf7aa0d0bff0ad063f354ad43c167fb4be3cd12fbf1ca17dbf07107ebfe78e6a3fc5b6a2bf2fba1cbf2e6e3e3ff49a8c3fd25446bfc239ce3e2f1ca33e9cc5203ffb8922408a6731bf7d5a60bf6c3017c07b1a1e3e32d91b3f98e4c3bf50b0fc3da21fbdbe1689813f5b8b393f91672d3fab3d47bf385ae6bdb8badf3c1ab0a73f6e8135becf7013bed1785fbf9f55d83eb6b4a23f3ceb32bed9b8edbfdf1e1bbf22eb193f645cb23e3cc2e1bd7e0ab43f10c544bce832c03e904f0dbf394edebf808a2cbf07e33f40948c056e756d7079948c0564747970659493948c02663494898887945294284b038c013c944e4e4e4affffffff4affffffff4b007494624b014b8086948c014394749452942e', '2026-10-12 09:16:25.706761');


--
-- Name: cameras_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.cameras_id_seq', 1, true);


--
-- Name: entry_events_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.entry_events_id_seq', 53, true);


--
-- Name: face_embeddings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.face_embeddings_id_seq', 4, true);


--
-- Name: students_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.students_id_seq', 22, true);


--
-- PostgreSQL database dump complete
--

\unrestrict 6n03an4fPetDmYx1GRZiV4PTKDaBBgwpUZhgmHv6PxTot5c34J7cFNtTXMWR274

