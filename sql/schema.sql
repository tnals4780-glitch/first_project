-- =========================================================
-- 회원관리 시스템 - 데이터베이스 & 테이블 만들기
-- MySQL Workbench 에서 TODO 를 채운 뒤, 이 파일 전체를 실행하세요.
-- =========================================================

-- 한글이 깨지지 않도록 문자 인코딩 지정
SET NAMES utf8mb4;

-- 1) 데이터베이스 만들기
CREATE DATABASE IF NOT EXISTS member_db DEFAULT CHARACTER SET utf8mb4;
USE member_db;

-- 2) 회원 테이블 만들기 (이미 있으면 지우고 새로 만듦)
DROP TABLE IF EXISTS members;

-- TODO [STEP 0]: members 테이블을 만드는 CREATE TABLE 문을 작성하세요.
--
--   컬럼        자료형          조건
--   ---------- -------------- ---------------------------------------
--   id          INT            자동 증가(AUTO_INCREMENT), 기본 키(PRIMARY KEY)
--   userid      VARCHAR(20)    비어 있으면 안 됨(NOT NULL), 중복 불가(UNIQUE)
--   password    VARCHAR(100)   NOT NULL
--   name        VARCHAR(30)    NOT NULL
--   email       VARCHAR(100)   NOT NULL
--   phone       VARCHAR(20)    (비워도 됨)
--   role        VARCHAR(10)    NOT NULL, 기본값 'user'
--   created_at  DATETIME       NOT NULL, 기본값 CURRENT_TIMESTAMP (현재 시간)
create table members(
					id int  AUTO_INCREMENT PRIMARY KEY,
                    userid VARCHAR(20) NOT NULL UNIQUE,
                    password VARCHAR(100) NOT NULL,
                    name VARCHAR(30) NOT NULL,
                    email VARCHAR(100) NOT NULL,
                    phone VARCHAR(20),
                    role VARCHAR(10) NOT NULL default 'user',
                    created_at datetime NOT NULL default CURRENT_TIMESTAMP
                    );
-- 테이블 생성시 조건을 뒤에 적어주면 해당 조건으로 테이블 생성됨


-- ALTER TABLE `member_db`.`members` 
-- CHANGE COLUMN `id` `id` INT NOT NULL ,
-- CHANGE COLUMN `userid` `userid` VARCHAR(20) NOT NULL ,
-- CHANGE COLUMN `password` `password` VARCHAR(100) NOT NULL ,
-- CHANGE COLUMN `name` `name` VARCHAR(30) NOT NULL ,
-- CHANGE COLUMN `email` `email` VARCHAR(100) NOT NULL ,
-- CHANGE COLUMN `role` `role` VARCHAR(10) NOT NULL DEFAULT 'user' ,
-- CHANGE COLUMN `created_at` `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ,
-- ADD PRIMARY KEY (`id`);
-- ;





-- 3) 관리자 계정 넣기 (관리자는 회원가입 화면이 아니라 여기서 직접 만듦)
INSERT INTO members (userid, password, name, email, phone, role)
VALUES ('admin', 'admin1234', '관리자', 'admin@example.com', NULL, 'admin');

-- 4) 테스트용 일반 회원 (필요 없으면 지워도 됨)
INSERT INTO members (userid, password, name, email, phone)
VALUES ('hong123', '1234', '홍길동', 'hong@example.com', '010-1234-5678'),
       ('kim77',   '1234', '김영희', 'kim@example.com',  NULL);

commit;

-- 5) 확인
SELECT * FROM members;
