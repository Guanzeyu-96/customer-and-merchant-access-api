-- 创建项目流程表
CREATE TABLE projects (
    project_id INT NOT NULL PRIMARY KEY COMMENT '项目ID',
    name VARCHAR(255) NOT NULL COMMENT '项目名称',
    chain_info VARCHAR(255) NOT NULL COMMENT '项目链条',
    agent VARCHAR(255) NOT NULL COMMENT '经办人',
    company_name VARCHAR(255) NOT NULL COMMENT '企业名称',
    type ENUM('customer', 'supplier') NOT NULL COMMENT '项目类型：客户或供应商',
    stage INT NOT NULL DEFAULT 0 COMMENT '当前项目流程进度，init为0',
    enter_evaluations_total_score INT COMMENT '总分',
    enter_evaluations_grade CHAR(1) COMMENT '等级：A/B/C/D',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
);
